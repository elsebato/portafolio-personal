/**
 * Portfolio — Vanilla JS Refactorizado
 */
(function () {
    'use strict';

    const SECTIONS = [
        { id: 'inicio',      label: 'Inicio' },
        { id: 'sobremi',     label: 'Sobre mí' },
        { id: 'proyectos',   label: 'Proyectos' },
        { id: 'juegos',      label: 'Juegos' },
        { id: 'contactame',  label: 'Contáctame' },
        { id: 'reviews',     label: 'Reseñas' },
    ];
    const DEFAULT_SECTION = 'inicio';

    const els = {
        content:       document.getElementById('content'),
        year:          document.getElementById('year'),
        
        // Configuración y Modo Video
        btnSettings:   document.getElementById('btn-settings'),
        settingsPanel: document.getElementById('settings-panel'),
        btnVideoMode:  document.getElementById('btn-video-mode'),
        btnExitVideo:  document.getElementById('btn-exit-video-mode'),
        rotateAlert:   document.getElementById('rotate-alert'),

        // Menús y Navegación
        menuOverlay:      document.getElementById('menu-overlay'),
        pcSubmenuOverlay: document.getElementById('pc-submenu-overlay'),
        btnMobileMenu:    document.getElementById('btn-mobile-menu'),
        mobileMenu:       document.getElementById('mobile-menu'),
        mobileLinks:      document.querySelectorAll('.mobile-link'),
    };

    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function isKnownSection(id) {
        return SECTIONS.some(function (s) { return s.id === id; });
    }

    // ============================================================
    // LÓGICA DE NAVEGACIÓN Y MENÚS
    // ============================================================
    function initNavigation() {
        function closeAllPanels() {
            if (els.mobileMenu && !els.mobileMenu.classList.contains('opacity-0')) {
                els.mobileMenu.classList.add('-translate-y-4', 'opacity-0', 'pointer-events-none');
                els.mobileMenu.classList.remove('translate-y-0', 'opacity-100');
            }
            if (els.menuOverlay) {
                els.menuOverlay.classList.add('opacity-0', 'pointer-events-none');
                els.menuOverlay.classList.remove('opacity-100');
            }
        }

        function toggleMobileMenu() {
            if (!els.mobileMenu) return;
            const isOpen = !els.mobileMenu.classList.contains('opacity-0');
            closeAllPanels();
            if (!isOpen) {
                els.mobileMenu.classList.remove('-translate-y-4', 'opacity-0', 'pointer-events-none');
                els.mobileMenu.classList.add('translate-y-0', 'opacity-100');
                if (els.menuOverlay) {
                    els.menuOverlay.classList.remove('opacity-0', 'pointer-events-none');
                    els.menuOverlay.classList.add('opacity-100');
                }
            }
        }

        if (els.btnMobileMenu) {
            els.btnMobileMenu.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleMobileMenu();
            });
        }

        els.mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (els.mobileMenu && !els.mobileMenu.classList.contains('opacity-0')) toggleMobileMenu();
            });
        });

        if (els.menuOverlay) els.menuOverlay.addEventListener('click', closeAllPanels);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeAllPanels();
        });
    }

    function initPcMenuFade() {
        const mainNav = document.getElementById('main-nav');
        if (!mainNav || !els.pcSubmenuOverlay) return;
        mainNav.addEventListener('mouseenter', () => els.pcSubmenuOverlay.classList.add('opacity-100'));
        mainNav.addEventListener('mouseleave', () => els.pcSubmenuOverlay.classList.remove('opacity-100'));
    }

    // ============================================================
    // LÓGICA DE LA BARRA DE BÚSQUEDA
    // ============================================================
    function initSearch() {
        const btnSearchToggle = document.getElementById('btn-search-toggle');
        const searchDropdown = document.getElementById('search-dropdown');
        const btnSearchClose = document.getElementById('btn-search-close');

        if (!btnSearchToggle || !searchDropdown) return;

        btnSearchToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isClosed = searchDropdown.classList.contains('closed');
            
            if (isClosed) {
                searchDropdown.classList.remove('closed');
                searchDropdown.classList.add('open');
                searchDropdown.querySelector('input').focus();
            } else {
                searchDropdown.classList.remove('open');
                searchDropdown.classList.add('closed');
            }
        });

        if (btnSearchClose) {
            btnSearchClose.addEventListener('click', () => {
                searchDropdown.classList.remove('open');
                searchDropdown.classList.add('closed');
            });
        }

        document.addEventListener('click', (e) => {
            if (!searchDropdown.contains(e.target) && !btnSearchToggle.contains(e.target)) {
                searchDropdown.classList.remove('open');
                searchDropdown.classList.add('closed');
            }
        });
    }

    // ============================================================
    // LÓGICA DEL REPRODUCTOR SPOTIFY (Maximizar y Arrastrar)
    // ============================================================
    function initSpotify() {
        const btnMaximize = document.getElementById('btn-maximize-spotify');
        const drawer = document.getElementById('spotify-drawer');
        const btnCloseDrawer = document.getElementById('btn-close-spotify-drawer');
        const player = document.getElementById('floating-spotify');
        const dragHandle = document.getElementById('spotify-drag-handle');

        if (btnMaximize && drawer) {
            btnMaximize.addEventListener('click', () => drawer.classList.remove('translate-x-full'));
        }
        if (btnCloseDrawer && drawer) {
            btnCloseDrawer.addEventListener('click', () => drawer.classList.add('translate-x-full'));
        }

        // Lógica para Arrastrar (Drag and Drop)
        if (player && dragHandle) {
            let isDragging = false;
            let offsetX = 0, offsetY = 0;

            dragHandle.addEventListener('mousedown', (e) => {
                if (e.target.closest('button')) return;
                
                isDragging = true;
                const rect = player.getBoundingClientRect();
                
                offsetX = e.clientX - rect.left;
                offsetY = e.clientY - rect.top;
                
                player.style.right = 'auto';
                player.style.bottom = 'auto';
                player.style.left = rect.left + 'px';
                player.style.top = rect.top + 'px';
            });

            document.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                
                let newX = e.clientX - offsetX;
                let newY = e.clientY - offsetY;

                if (newX < 0) newX = 0;
                if (newY < 0) newY = 0;
                if (newX + player.offsetWidth > window.innerWidth) newX = window.innerWidth - player.offsetWidth;
                if (newY + player.offsetHeight > window.innerHeight) newY = window.innerHeight - player.offsetHeight;

                player.style.left = newX + 'px';
                player.style.top = newY + 'px';
            });

            document.addEventListener('mouseup', () => {
                isDragging = false;
            });

            dragHandle.addEventListener('touchstart', (e) => {
                if (e.target.closest('button')) return;
                
                isDragging = true;
                const touch = e.touches[0];
                const rect = player.getBoundingClientRect();
                
                offsetX = touch.clientX - rect.left;
                offsetY = touch.clientY - rect.top;
                
                player.style.right = 'auto';
                player.style.bottom = 'auto';
                player.style.left = rect.left + 'px';
                player.style.top = rect.top + 'px';
            }, { passive: true });

            document.addEventListener('touchmove', (e) => {
                if (!isDragging) return;
                const touch = e.touches[0];
                
                let newX = touch.clientX - offsetX;
                let newY = touch.clientY - offsetY;

                if (newX < 0) newX = 0;
                if (newY < 0) newY = 0;
                if (newX + player.offsetWidth > window.innerWidth) newX = window.innerWidth - player.offsetWidth;
                if (newY + player.offsetHeight > window.innerHeight) newY = window.innerHeight - player.offsetHeight;

                player.style.left = newX + 'px';
                player.style.top = newY + 'px';
            }, { passive: true });

            document.addEventListener('touchend', () => {
                isDragging = false;
            });
        }
    }

    // ============================================================
    // RESEÑAS
    // ============================================================
    async function renderReviews() {
        const reviewsList = document.getElementById('reviews-list');
        if(!reviewsList) return;
        
        reviewsList.innerHTML = '<p class="text-sm text-zinc-600 animate-pulse">Cargando reseñas...</p>';
        try {
            const res = await fetch('/api/getReviews');
            if (!res.ok) throw new Error('Error al obtener reseñas');
            const reviews = await res.json();
            
            if (!reviews || reviews.length === 0) {
                reviewsList.innerHTML = '<p class="text-sm text-zinc-600">No hay reseñas aún. ¡Sé el primero!</p>';
                return;
            }
            
            reviewsList.innerHTML = reviews.map(r => `
                <article class="rounded-xl border border-zinc-800/50 bg-zinc-900/20 p-5 space-y-3 fade-in">
                    <header class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400">
                                ${escapeHtml(r.user_name).charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <p class="text-sm font-bold text-zinc-200">${escapeHtml(r.user_name)}</p>
                                <p class="text-[11px] text-zinc-500">${new Date(r.created_at).toLocaleString()}</p>
                            </div>
                        </div>
                    </header>
                    <p class="text-sm text-zinc-300 leading-relaxed">${escapeHtml(r.comment)}</p>
                </article>
            `).join('');
        } catch (error) {
            reviewsList.innerHTML = '<p class="text-sm text-red-500">Error de conexión con la base de datos.</p>';
        }
    }

    function initReviewsPanel() {
        const form = document.getElementById('review-form');
        const inputName = document.getElementById('review-name');
        const inputText = document.getElementById('review-text');
        
        if(!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const newReview = { user_name: inputName.value.trim(), comment: inputText.value.trim() };
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            try {
                const res = await fetch('/api/postReview', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newReview)
                });
                if (res.ok) {
                    await renderReviews();
                    form.reset();
                } else {
                    const errorData = await res.json();
                    alert(`Error: ${errorData.error || 'No se pudo guardar la reseña'}`);
                }
            } catch (error) {
                alert("No se pudo conectar con el servidor.");
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // ============================================================
    // RENDERIZADO DE SECCIONES
    // ============================================================
    function renderSection(id) {
        const tpl = document.getElementById('tpl-' + id);
        if (!tpl) {
            els.content.innerHTML = `<p class="text-zinc-500">Sección "${escapeHtml(id)}" no encontrada.</p>`;
            return;
        }
        els.content.replaceChildren(tpl.content.cloneNode(true));
        
        if (id === 'reviews') {
            renderReviews();
            initReviewsPanel();
        }
    }

    // ============================================================
    // AJUSTES (Modo Video)
    // ============================================================
    function initSettings() {
        function toggleSettingsPanel(forceClose = false) {
            if (!els.settingsPanel) return;
            const isCurrentlyOpen = els.settingsPanel.classList.contains('opacity-100');
            if (isCurrentlyOpen || forceClose) {
                els.settingsPanel.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
                els.settingsPanel.classList.add('opacity-0', '-translate-y-4', 'pointer-events-none');
                if (els.pcSubmenuOverlay) els.pcSubmenuOverlay.classList.remove('opacity-100');
            } else {
                els.settingsPanel.classList.remove('opacity-0', '-translate-y-4', 'pointer-events-none');
                els.settingsPanel.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
                if (els.pcSubmenuOverlay) els.pcSubmenuOverlay.classList.add('opacity-100');
            }
        }

        if(els.btnSettings) {
            els.btnSettings.addEventListener('click', (e) => { e.stopPropagation(); toggleSettingsPanel(); });
        }
        document.addEventListener('click', (e) => {
            if (els.settingsPanel && !els.settingsPanel.contains(e.target) && els.btnSettings && !els.btnSettings.contains(e.target)) toggleSettingsPanel(true);
        });
        if (els.pcSubmenuOverlay) {
            els.pcSubmenuOverlay.addEventListener('click', () => toggleSettingsPanel(true));
        }

        function checkOrientation() {
            if (!els.rotateAlert) return;
            const isMobile = window.innerWidth < 1024;
            const isPortrait = window.matchMedia("(orientation: portrait)").matches;
            const isVideoMode = document.body.classList.contains('video-only');

            if (isVideoMode && isMobile && isPortrait) {
                els.rotateAlert.classList.add('active');
            } else {
                els.rotateAlert.classList.remove('active');
            }
        }

        function setVideoMode(activate) {
            if (activate) {
                document.body.classList.add('video-only');
                els.btnVideoMode.textContent = 'ON';
                els.btnVideoMode.classList.add('bg-brand', 'text-zinc-950');
                els.btnVideoMode.classList.remove('bg-zinc-800', 'text-zinc-300');
                els.btnExitVideo.classList.remove('hidden');
                toggleSettingsPanel(true);
                checkOrientation();
            } else {
                document.body.classList.remove('video-only');
                els.btnVideoMode.textContent = 'OFF';
                els.btnVideoMode.classList.remove('bg-brand', 'text-zinc-950');
                els.btnVideoMode.classList.add('bg-zinc-800', 'text-zinc-300');
                els.btnExitVideo.classList.add('hidden');
                if(els.rotateAlert) els.rotateAlert.classList.remove('active');
            }
        }

        if(els.btnVideoMode) {
            els.btnVideoMode.addEventListener('click', () => {
                const isCurrentlyActive = document.body.classList.contains('video-only');
                setVideoMode(!isCurrentlyActive);
            });
        }
        if(els.btnExitVideo) {
            els.btnExitVideo.addEventListener('click', () => setVideoMode(false));
        }

        window.addEventListener('resize', checkOrientation);
        window.addEventListener('orientationchange', checkOrientation);
    }

    function initVideo() {
        const video = document.getElementById('bg-video');
        if (!video) return;
        
        video.muted = true;
        video.defaultMuted = true;
        video.setAttribute('muted', '');
        video.setAttribute('playsinline', '');
        video.setAttribute('webkit-playsinline', '');

        const playPromise = video.play();

        if (playPromise !== undefined) {
            playPromise.catch(() => {
                const forcePlay = () => {
                    video.play();
                    document.removeEventListener('click', forcePlay);
                    document.removeEventListener('touchstart', forcePlay);
                    document.removeEventListener('scroll', forcePlay);
                };
                document.addEventListener('click', forcePlay);
                document.addEventListener('touchstart', forcePlay);
                document.addEventListener('scroll', forcePlay);
            });
        }
    }

    function getCurrentHash() {
        const raw = window.location.hash.replace('#', '').trim();
        return isKnownSection(raw) ? raw : DEFAULT_SECTION;
    }

    function handleRouteChange() {
        renderSection(getCurrentHash());
    }

    function init() {
        initVideo();
        initNavigation(); 
        initPcMenuFade();
        initSettings();
        initSearch();
        initSpotify();
        
        if (!isKnownSection(window.location.hash.replace('#', ''))) {
            history.replaceState(null, '', '#' + DEFAULT_SECTION);
        }
        
        renderSection(getCurrentHash());
        window.addEventListener('hashchange', handleRouteChange);
        
        if(els.year) els.year.textContent = String(new Date().getFullYear());
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();