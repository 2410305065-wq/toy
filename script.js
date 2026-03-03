// TOYS Website Interactivity - Enhanced Premium Version

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Advanced Scroll Reveal using Intersection Observer
    const revealElements = document.querySelectorAll('[data-reveal]');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 3. Hero Parallax Effect
    const hero = document.querySelector('.hero');
    const shape1 = document.querySelector('.shape-1');
    const shape2 = document.querySelector('.shape-2');

    if (hero) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth) - 0.5;
            const y = (e.clientY / window.innerHeight) - 0.5;

            if (shape1) shape1.style.transform = `translate(${x * 50}px, ${y * 50}px)`;
            if (shape2) shape2.style.transform = `translate(${x * -30}px, ${y * -30}px)`;
        });
    }

    // 4. Enhanced Cart Simulation
    let cartCounter = 0;
    const cartCountEl = document.querySelector('.cart-count');
    const addToCartButtons = document.querySelectorAll('.btn-add');

    addToCartButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            cartCounter++;
            cartCountEl.textContent = cartCounter;

            // Visual feedback
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
            btn.style.background = '#FFD803';
            btn.style.color = '#33272A';

            // Particles/Confetti simulation (Simplified)
            createParticles(e.clientX, e.clientY);

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.style.color = '';
            }, 2000);

            // Bounce effect on cart icon
            const cartBtn = document.querySelector('.btn-cart');
            cartBtn.style.transform = 'scale(1.3) rotate(-10deg)';
            setTimeout(() => cartBtn.style.transform = '', 300);
        });
    });

    function createParticles(x, y) {
        for (let i = 0; i < 8; i++) {
            const p = document.createElement('div');
            p.style.position = 'fixed';
            p.style.left = x + 'px';
            p.style.top = y + 'px';
            p.style.width = '8px';
            p.style.height = '8px';
            p.style.backgroundColor = '#FF8BA7';
            p.style.borderRadius = '50%';
            p.style.pointerEvents = 'none';
            p.style.zIndex = '9999';
            document.body.appendChild(p);

            const destX = x + (Math.random() - 0.5) * 100;
            const destY = y + (Math.random() - 0.5) * 100;

            const anim = p.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${destX - x}px, ${destY - y}px) scale(0)`, opacity: 0 }
            ], {
                duration: 600,
                easing: 'cubic-bezier(0, .9, .57, 1)'
            });

            anim.onfinish = () => p.remove();
        }
    }

    // 5. Smooth Scrolling for Anchor Links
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

    // 6. Newsletter Mock Interaction
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector('button');
            const input = newsletterForm.querySelector('input');

            if (input.value) {
                btn.innerHTML = '<i class="fa-solid fa-check"></i>';
                btn.classList.add('success');
                input.value = '';
                input.placeholder = 'Welcome to the family!';

                setTimeout(() => {
                    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i>';
                }, 3000);
            }
        });
    }
});

