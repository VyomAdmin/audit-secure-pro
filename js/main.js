document.addEventListener('DOMContentLoaded', () => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Mobile Menu
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            menuBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
        });
    }

    // Hero Animations
    gsap.from('.gsap-hero-text', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.hero-visual', {
        x: 50,
        opacity: 0,
        duration: 1.5,
        delay: 0.5,
        ease: 'power2.out'
    });

    // Stats Counter
    const statItems = document.querySelectorAll('.stat-item strong');
    statItems.forEach(item => {
        const target = parseInt(item.getAttribute('data-target'));
        const suffix = item.innerText.replace(/[0-9]/g, ''); // keep + or %
        
        gsap.to(item, {
            innerText: target,
            duration: 2,
            snap: { innerText: 1 },
            ease: 'power1.out',
            onUpdate: function() {
                item.innerText = Math.ceil(this.targets()[0].innerText) + suffix;
            },
            scrollTrigger: {
                trigger: '.stats-bar',
                start: 'top 80%'
            }
        });
    });

    // Scroll Animations for Cards
    gsap.utils.toArray('.gsap-fade-up').forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // Sticky Header
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.5rem 0';
            header.style.background = 'rgba(15, 23, 42, 0.98)';
        } else {
            header.style.padding = '1rem 0';
            header.style.background = 'rgba(15, 23, 42, 0.95)';
        }
    });

    // Form Handling Stub
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending...';
            btn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                btn.innerText = 'Sent Successfully!';
                btn.style.backgroundColor = 'var(--color-success)';
                form.reset();
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.style.backgroundColor = '';
                }, 3000);
            }, 1500);
        });
    });
});
