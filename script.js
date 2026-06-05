document.addEventListener('DOMContentLoaded', () => {
    // 1. Custom Cursor
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0
        });
        gsap.to(follower, {
            x: e.clientX - 16,
            y: e.clientY - 16,
            duration: 0.15
        });
    });

    // Cursor Hover Effects
    const interactiveElements = document.querySelectorAll('a, button, .faq-question, .toggle-btn');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            follower.style.transform = 'scale(1.5)';
            follower.style.backgroundColor = 'rgba(0, 242, 255, 0.1)';
        });
        el.addEventListener('mouseleave', () => {
            follower.style.transform = 'scale(1)';
            follower.style.backgroundColor = 'transparent';
        });
    });

    // 2. Scroll Progress
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.querySelector('.scroll-progress').style.width = scrolled + '%';
        
        // Header Scrolled State
        if (winScroll > 50) {
            document.querySelector('.header').classList.add('scrolled');
        } else {
            document.querySelector('.header').classList.remove('scrolled');
        }
    });

    // 3. GSAP Hero Animations
    const tl = gsap.timeline();
    tl.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
    })
    .from('.hero-subtitle', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5')
    .from('.hero-btns', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5')
    .from('.stat-card', {
        scale: 0.8,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'back.out(1.7)'
    }, '-=0.5');

    // 4. Stats Counter Animation
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        const updateCount = () => {
            const count = +stat.innerText;
            const speed = 200;
            const inc = target / speed;
            if (count < target) {
                stat.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                stat.innerText = target + '+';
            }
        };
        
        ScrollTrigger.create({
            trigger: stat,
            start: 'top 80%',
            onEnter: updateCount
        });
    });

    // 5. Scroll Reveals
    gsap.utils.toArray('.section-header, .service-card, .bento-item, .pricing-card').forEach(box => {
        gsap.from(box, {
            scrollTrigger: {
                trigger: box,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // 6. Magnetic Buttons
    const magnets = document.querySelectorAll('.magnetic');
    magnets.forEach((magnet) => {
        magnet.addEventListener('mousemove', function(e) {
            const position = magnet.getBoundingClientRect();
            const x = e.pageX - position.left - position.width / 2;
            const y = e.pageY - position.top - position.height / 2;
            
            gsap.to(magnet, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        magnet.addEventListener('mouseleave', function(e) {
            gsap.to(magnet, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });

    // 7. Mouse-follow Glow for Service Cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        const glow = card.querySelector('.glow');
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            gsap.to(glow, {
                opacity: 1,
                x: x - 50,
                y: y - 50,
                duration: 0.3
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(glow, {
                opacity: 0,
                duration: 0.3
            });
        });
    });

    // 8. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 9. Pricing Toggle
    const pricingToggle = document.getElementById('pricingToggle');
    const prices = document.querySelectorAll('.price span');
    const monthlyPrices = [29, 99, 'Custom'];
    const yearlyPrices = [290, 990, 'Custom'];
    
    pricingToggle.addEventListener('click', () => {
        pricingToggle.classList.toggle('active');
        const isYearly = pricingToggle.classList.contains('active');
        
        prices.forEach((price, index) => {
            const targetPrice = isYearly ? yearlyPrices[index] : monthlyPrices[index];
            if (typeof targetPrice === 'number') {
                gsap.to(price, {
                    innerText: targetPrice,
                    duration: 0.5,
                    snap: { innerText: 1 }
                });
            } else {
                price.innerText = targetPrice;
            }
        });
    });

    // 10. Contact Form Logic
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerText = 'Message Sent!';
                btn.style.background = '#00ff00';
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 11. Auth State Header Logic
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const headerBtn = document.getElementById('headerBtn');
    const userProfile = document.getElementById('userProfile');
    const headerAvatar = document.getElementById('headerAvatar');
    const headerName = document.getElementById('headerName');

    if (isLoggedIn && headerBtn && userProfile) {
        headerBtn.style.display = 'none';
        userProfile.style.display = 'flex';
        
        const storedName = localStorage.getItem('userName') || 'User';
        const storedAvatar = localStorage.getItem('userAvatar');
        
        headerName.innerText = storedName;
        if (storedAvatar) {
            headerAvatar.src = storedAvatar;
        }

        userProfile.addEventListener('click', () => {
            window.location.href = 'profile.html';
        });
    }
});
