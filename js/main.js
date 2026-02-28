/* ========================================
   KADR.FILMS — Main JavaScript
   ======================================== */

(function () {
    'use strict';

    // === PRELOADER ===
    const preloader = document.getElementById('preloader');

    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('loaded');
            document.body.style.overflow = '';
            initRevealAnimations();
        }, 2200);
    });

    // Prevent scroll during preload
    document.body.style.overflow = 'hidden';

    // === CUSTOM CURSOR ===
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');

    if (cursor && follower && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        });

        function animateFollower() {
            followerX += (mouseX - followerX) * 0.12;
            followerY += (mouseY - followerY) * 0.12;
            follower.style.left = followerX + 'px';
            follower.style.top = followerY + 'px';
            requestAnimationFrame(animateFollower);
        }
        animateFollower();

        // Hover effect on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .portfolio-item-inner, .masonry-item-inner, .instagram-item, .film-player-inner, .play-button');

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                follower.classList.add('hovering');
            });
            el.addEventListener('mouseleave', () => {
                follower.classList.remove('hovering');
            });
        });
    }

    // === NAVIGATION ===
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    // Scroll effect
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });

    // Mobile menu toggle
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('open');

            if (mobileMenu.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close on link click
        const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // === REVEAL ANIMATIONS ===
    function initRevealAnimations() {
        const reveals = document.querySelectorAll('.reveal');

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        reveals.forEach(el => observer.observe(el));
    }

    // Run immediately as fallback if load event already fired
    if (document.readyState === 'complete') {
        setTimeout(initRevealAnimations, 2400);
    }

    // === PORTFOLIO FILTER ===
    const filterBtns = document.querySelectorAll('.filter-btn');
    const masonryItems = document.querySelectorAll('.masonry-item');

    if (filterBtns.length && masonryItems.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.dataset.filter;

                masonryItems.forEach(item => {
                    if (filter === 'all' || item.dataset.category === filter) {
                        item.classList.remove('hidden');
                        // Trigger re-reveal
                        setTimeout(() => {
                            item.querySelector('.masonry-item-inner').style.opacity = '1';
                        }, 50);
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });
    }

    // === CONTACT — no form needed, using Instagram DM ===

    // === SMOOTH SCROLL FOR ANCHOR LINKS ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // === PARALLAX-LIKE EFFECT ON HERO ===
    const hero = document.getElementById('hero');

    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroContent = hero.querySelector('.hero-content');

            if (scrolled < window.innerHeight) {
                const opacity = 1 - (scrolled / (window.innerHeight * 0.7));
                const translate = scrolled * 0.3;

                if (heroContent) {
                    heroContent.style.transform = `translateY(${translate}px)`;
                    heroContent.style.opacity = Math.max(0, opacity);
                }
            }
        }, { passive: true });
    }

    // === PAGE TRANSITION EFFECT ===
    const links = document.querySelectorAll('a:not([target="_blank"]):not([href^="#"]):not([href^="mailto"]):not([href^="tel"])');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href.endsWith('.html')) {
                e.preventDefault();
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.4s ease';

                setTimeout(() => {
                    window.location.href = href;
                }, 400);
            }
        });
    });

    // Fade in on page load
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.6s ease';

    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // === CINEMATIC TEXT ANIMATION (Hero) ===
    const heroTitleLines = document.querySelectorAll('.hero-title-line');

    if (heroTitleLines.length) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                heroTitleLines.forEach((line, index) => {
                    setTimeout(() => {
                        line.style.opacity = '1';
                        line.style.transform = 'translateY(0)';
                    }, 2400 + (index * 200));
                });
            }, 0);
        });

        // Initial state
        heroTitleLines.forEach(line => {
            line.style.opacity = '0';
            line.style.transform = 'translateY(20px)';
            line.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        });
    }

})();
