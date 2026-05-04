document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('js-ready');

    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelector('.nav-links');

    if (navContainer && navLinks) {
        const navToggle = document.createElement('button');
        navToggle.className = 'nav-toggle';
        navToggle.type = 'button';
        navToggle.setAttribute('aria-label', '打开导航菜单');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.innerHTML = [
            '<span class="nav-toggle-bar"></span>',
            '<span class="nav-toggle-bar"></span>',
            '<span class="nav-toggle-bar"></span>'
        ].join('');

        navContainer.appendChild(navToggle);

        const closeNav = () => {
            navLinks.classList.remove('open');
            document.body.classList.remove('nav-open');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.setAttribute('aria-label', '打开导航菜单');
        };

        const openNav = () => {
            navLinks.classList.add('open');
            document.body.classList.add('nav-open');
            navToggle.setAttribute('aria-expanded', 'true');
            navToggle.setAttribute('aria-label', '关闭导航菜单');
        };

        navToggle.addEventListener('click', () => {
            if (navLinks.classList.contains('open')) {
                closeNav();
                return;
            }

            openNav();
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeNav);
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                closeNav();
            }
        });

        document.addEventListener('click', event => {
            if (!navLinks.classList.contains('open')) {
                return;
            }

            if (!navContainer.contains(event.target)) {
                closeNav();
            }
        });
    }

    // Scroll Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -8% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (!target) {
                return;
            }

            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Navbar Active State (Simple implementation)
    const currentPath = window.location.pathname;
    const navItems = document.querySelectorAll('.nav-links a');

    navItems.forEach(link => {
        if (link.getAttribute('href') === currentPath.split('/').pop()) {
            link.classList.add('active');
        }
    });

    const albumNavLinks = Array.from(document.querySelectorAll('.album-nav__link[data-target]'));
    if (albumNavLinks.length) {
        const albumSections = albumNavLinks
            .map(link => document.getElementById(link.dataset.target))
            .filter(Boolean);

        const setActiveAlbumLink = id => {
            albumNavLinks.forEach(link => {
                link.classList.toggle('active', link.dataset.target === id);
            });
        };

        const albumObserver = new IntersectionObserver(entries => {
            const visibleEntry = entries
                .filter(entry => entry.isIntersecting)
                .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

            if (visibleEntry) {
                setActiveAlbumLink(visibleEntry.target.id);
            }
        }, {
            root: null,
            rootMargin: '-18% 0px -55% 0px',
            threshold: [0, 0.2, 0.4, 0.6]
        });

        albumSections.forEach(section => albumObserver.observe(section));
    }
});
