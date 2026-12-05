(() => {
    'use strict';

    const MODAL_DISMISSED_KEY = 'xmas_modal_dismissed';

    let lastFocusedElement = null;

    function isTruthySetting(value) {
        return value === '1' || value === 'true';
    }

    function prefersReducedMotion() {
        return typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function initSnow() {
        if (prefersReducedMotion()) {
            return;
        }

        const flakeCount = window.innerWidth < 768 ? 24 : 42;
        const layer = document.createElement('div');
        layer.className = 'xmas-snow-layer';
        layer.setAttribute('aria-hidden', 'true');

        const fragment = document.createDocumentFragment();

        for (let i = 0; i < flakeCount; i += 1) {
            const flake = document.createElement('div');
            flake.className = 'xmas-snow-flake';

            const dot = document.createElement('span');
            dot.className = 'xmas-snow-dot';

            const size = Math.random() * 7 + 4;
            const opacity = Math.random() * 0.65 + 0.35;
            const fallDuration = Math.random() * 5 + 6;
            const swayDuration = Math.random() * 2 + 2;
            const fallDelay = -(Math.random() * fallDuration);
            const swayDelay = -(Math.random() * swayDuration);

            flake.style.width = `${size.toFixed(1)}px`;
            flake.style.height = `${size.toFixed(1)}px`;
            flake.style.left = `${(Math.random() * 100).toFixed(2)}vw`;
            flake.style.opacity = opacity.toFixed(2);
            flake.style.animation = `xmasSnowFall ${fallDuration.toFixed(2)}s linear ${fallDelay.toFixed(2)}s infinite`;
            dot.style.animation = `xmasSnowSway ${swayDuration.toFixed(2)}s ease-in-out ${swayDelay.toFixed(2)}s infinite alternate`;

            flake.appendChild(dot);
            fragment.appendChild(flake);
        }

        layer.appendChild(fragment);
        document.body.appendChild(layer);

        document.addEventListener('visibilitychange', () => {
            layer.classList.toggle('xmas-paused', document.hidden);
        });
    }

    function isModalDismissed() {
        try {
            return window.sessionStorage.getItem(MODAL_DISMISSED_KEY) === '1';
        } catch {
            return false;
        }
    }

    function markModalDismissed() {
        try {
            window.sessionStorage.setItem(MODAL_DISMISSED_KEY, '1');
        } catch {
            // Ignore storage errors in restricted browsing contexts.
        }
    }

    function openModal(modal) {
        if (!modal) {
            return;
        }
        lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        modal.hidden = false;

        const focusTarget = modal.querySelector('.xmas-btn-primary, .xmas-modal-close');
        if (focusTarget instanceof HTMLElement) {
            focusTarget.focus();
        }
    }

    function closeModal(modal) {
        if (!modal || modal.hidden) {
            return;
        }
        modal.hidden = true;
        markModalDismissed();

        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    }

    function initModal() {
        const modal = document.getElementById('xmasModal');
        if (!modal) {
            return;
        }

        if (!isModalDismissed()) {
            openModal(modal);
        }

        modal.addEventListener('click', (event) => {
            const target = event.target;
            if (!(target instanceof Element)) {
                return;
            }
            if (target === modal || target.closest('[data-xmas-close="true"]')) {
                closeModal(modal);
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !modal.hidden) {
                closeModal(modal);
            }
        });
    }

    function applyIconColors(wrap) {
        const colorPattern = /^(#[0-9a-fA-F]{3,8}|rgb\([^)]+\)|rgba\([^)]+\)|hsl\([^)]+\)|hsla\([^)]+\)|[a-zA-Z]{1,20})$/;
        const colorMap = [
            ['starColor', '--xmas-icon-star-color'],
            ['musicColor', '--xmas-icon-music-color'],
            ['treeColor', '--xmas-icon-tree-color'],
            ['snowStarColor', '--xmas-icon-snowstar-color'],
            ['bellColor', '--xmas-icon-bell-color'],
        ];

        for (const [datasetKey, cssVar] of colorMap) {
            const value = (wrap.dataset[datasetKey] || '').trim();
            if (value && colorPattern.test(value)) {
                wrap.style.setProperty(cssVar, value);
            }
        }
    }

    function init() {
        const wrap = document.getElementById('xmas-wrap');
        if (!wrap) {
            return;
        }

        if (wrap.dataset.theme === 'dark') {
            document.body.classList.add('xmas-dark-mode');
        }

        applyIconColors(wrap);

        if (isTruthySetting(wrap.dataset.enableSnow)) {
            initSnow();
        }

        if (isTruthySetting(wrap.dataset.enableModal)) {
            initModal();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
