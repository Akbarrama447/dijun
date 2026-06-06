/* ===========================================
   DIJUN SERVICE - EPIC JAVASCRIPT ANIMATIONS
   =========================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* =============================================
    1. PARTICLE SYSTEM (Canvas Background)
    ============================================= */
    function createParticles() {
        const canvas = document.createElement('canvas');
        canvas.id = 'particles-canvas';
        document.body.prepend(canvas);
        const ctx = canvas.getContext('2d');

        let particles = [];
        let mouseX = 0;
        let mouseY = 0;
        let animationId;
        let isPageVisible = true;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function createParticle() {
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,
                size: Math.random() * 2.5 + 1,
                opacity: Math.random() * 0.5 + 0.2,
                color: Math.random() > 0.5 ? '#3b82f6' : '#a855f7'
            };
        }

        function init() {
            resizeCanvas();
            const count = Math.min(Math.floor(canvas.width * canvas.height / 8000), 80);
            particles = Array.from({ length: count }, createParticle);
        }

        function draw() {
            if (!isPageVisible) {
                animationId = requestAnimationFrame(draw);
                return;
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p, i) => {
                const dx = mouseX - p.x;
                const dy = mouseY - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 200) {
                    const force = (200 - dist) / 200 * 0.3;
                    p.vx -= dx / dist * force;
                    p.vy -= dy / dist * force;
                }

                p.x += p.vx;
                p.y += p.vy;

                if (p.x < -10) p.x = canvas.width + 10;
                if (p.x > canvas.width + 10) p.x = -10;
                if (p.y < -10) p.y = canvas.height + 10;
                if (p.y > canvas.height + 10) p.y = -10;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color === '#3b82f6' ? '59,130,246' : '168,85,247'}, ${p.opacity})`;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx2 = p.x - p2.x;
                    const dy2 = p.y - p2.y;
                    const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
                    
                    if (dist2 < 150) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(59,130,246, ${0.08 * (1 - dist2 / 150)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            });

            animationId = requestAnimationFrame(draw);
        }

        // Pause when tab is hidden
        document.addEventListener('visibilitychange', () => {
            isPageVisible = !document.hidden;
        });

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        document.addEventListener('touchmove', (e) => {
            mouseX = e.touches[0].clientX;
            mouseY = e.touches[0].clientY;
        }, { passive: true });

        window.addEventListener('resize', () => {
            resizeCanvas();
            const count = Math.min(Math.floor(canvas.width * canvas.height / 8000), 80);
            particles = Array.from({ length: count }, createParticle);
        });

        init();
        draw();
    }
    createParticles();

    /* =============================================
    1.5 FLOATING TECH ICONS BACKGROUND
    ============================================= */
    function createFloatingIcons() {
        const icons = [
            'fa-microchip', 'fa-laptop', 'fa-desktop', 'fa-hdd',
            'fa-memory', 'fa-fan', 'fa-keyboard', 'fa-bolt',
            'fa-shield-alt', 'fa-cogs', 'fa-wrench', 'fa-code',
            'fa-database', 'fa-server', 'fa-wifi', 'fa-plug'
        ];
        
        const container = document.createElement('div');
        container.className = 'floating-icons-container';
        container.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            overflow: hidden;
        `;
        document.body.appendChild(container);
        
        // Create floating icons
        for (let i = 0; i < 20; i++) {
            const icon = document.createElement('i');
            icon.className = `fas ${icons[i % icons.length]} floating-tech-icon`;
            const size = Math.random() * 20 + 12;
            icon.style.cssText = `
                position: absolute;
                font-size: ${size}px;
                color: rgba(59, 130, 246, ${Math.random() * 0.06 + 0.02});
                left: ${Math.random() * 100}%;
                bottom: -50px;
                animation: floatUp ${Math.random() * 20 + 15}s linear infinite;
                animation-delay: ${Math.random() * 15}s;
                opacity: 0;
            `;
            container.appendChild(icon);
        }
    }
    createFloatingIcons();

    /* =============================================
    1.6 MOBILE DETECTION - disable heavy effects on mobile
    ============================================= */
    const isMobileDevice = window.innerWidth <= 768 || 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    /* =============================================
    1.7 ICE CRYSTAL PARTICLES (desktop only)
    ============================================= */
    if (!isMobileDevice) {
        (function createIceCrystals() {
            let lastSpawn = 0;
            const minInterval = 30;
            
            document.addEventListener('mousemove', (e) => {
                const now = Date.now();
                if (now - lastSpawn < minInterval) return;
                lastSpawn = now;
                
                const count = Math.floor(Math.random() * 2) + 2;
                for (let i = 0; i < count; i++) {
                    const crystal = document.createElement('div');
                    crystal.className = 'ice-crystal';
                    const offsetX = (Math.random() - 0.5) * 30;
                    const offsetY = (Math.random() - 0.5) * 30;
                    const size = Math.random() * 8 + 6;
                    const duration = Math.random() * 0.6 + 0.8;
                    
                    crystal.style.cssText = `
                        left: ${e.clientX + offsetX}px;
                        top: ${e.clientY + offsetY}px;
                        animation-duration: ${duration}s;
                        font-size: ${size}px;
                        --crystal-size: ${size}px;
                    `;
                    document.body.appendChild(crystal);
                    setTimeout(() => crystal.remove(), duration * 1000);
                }
            });
        })();

        /* =============================================
        1.8 CLICK RIPPLE EFFECT (desktop only)
        ============================================= */
        (function createClickRipple() {
            document.addEventListener('click', (e) => {
                const ripple = document.createElement('div');
                ripple.className = 'click-ripple';
                ripple.style.cssText = `left: ${e.clientX}px; top: ${e.clientY}px;`;
                document.body.appendChild(ripple);
                setTimeout(() => ripple.remove(), 1000);
            });
        })();
    }

    /* =============================================
    1.9 FLOATING BINARY DIGITS - lighter on mobile
    ============================================= */
    (function createBinaryDigits() {
        const container = document.createElement('div');
        container.style.cssText = `position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: -1; overflow: hidden;`;
        document.body.appendChild(container);
        
        function spawnDigit() {
            const digit = document.createElement('span');
            digit.className = 'binary-digit';
            const isOne = Math.random() > 0.5;
            const size = Math.random() * 12 + 8;
            const duration = Math.random() * 15 + 10;
            
            digit.textContent = isOne ? '1' : '0';
            digit.style.cssText = `left: ${Math.random() * 100}%; bottom: -30px; font-size: ${size}px; color: rgba(59, 130, 246, ${Math.random() * 0.04 + 0.01}); animation-duration: ${duration}s;`;
            container.appendChild(digit);
            setTimeout(() => digit.remove(), duration * 1000);
        }
        
        function scheduleSpawn() {
            const interval = isMobileDevice ? 3000 : 1500; // slower on mobile
            setTimeout(() => {
                spawnDigit();
                if (Math.random() > 0.7 && !isMobileDevice) spawnDigit();
                scheduleSpawn();
            }, Math.random() * interval + 500);
        }
        scheduleSpawn();
    })();

    /* =============================================
    2. CURSOR FOLLOWER EFFECT
    ============================================= */
    function createCursorEffects() {
        const follower = document.createElement('div');
        follower.className = 'cursor-follower';
        document.body.appendChild(follower);

        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        document.body.appendChild(trail);

        let mouseX = 0, mouseY = 0;
        let trailX = 0, trailY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            follower.style.left = mouseX + 'px';
            follower.style.top = mouseY + 'px';
        });

        function animateTrail() {
            trailX += (mouseX - trailX) * 0.1;
            trailY += (mouseY - trailY) * 0.1;
            trail.style.left = trailX + 'px';
            trail.style.top = trailY + 'px';
            requestAnimationFrame(animateTrail);
        }
        requestAnimationFrame(animateTrail);

        const interactiveElements = document.querySelectorAll('.btn, a, .service-card, .portfolio-item, .filter-btn, .social-link');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => trail.classList.add('hover'));
            el.addEventListener('mouseleave', () => trail.classList.remove('hover'));
        });

        // Remove cursor effects on touch devices
        const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (isTouch) {
            follower.style.display = 'none';
            trail.style.display = 'none';
        }
    }

    function checkAndApplyCursorEffects() {
        const existingFollower = document.querySelector('.cursor-follower');
        const isMobile = window.innerWidth <= 768;
        
        if (isMobile) {
            if (existingFollower) {
                existingFollower.style.display = 'none';
                const trail = document.querySelector('.cursor-trail');
                if (trail) trail.style.display = 'none';
            }
        } else {
            if (existingFollower) {
                existingFollower.style.display = '';
                const trail = document.querySelector('.cursor-trail');
                if (trail) trail.style.display = '';
            } else {
                createCursorEffects();
            }
        }
    }
    checkAndApplyCursorEffects();
    window.addEventListener('resize', checkAndApplyCursorEffects);

    /* =============================================
    3. TYPEWRITER EFFECT
    ============================================= */
    function typeWriter() {
        const element = document.getElementById('typewriter-text');
        if (!element) return;

        const text = 'Dijun Service hadir untuk memberikan solusi perbaikan laptop dan komputer terbaik dengan teknisi berpengalaman, harga terjangkau, dan pelayanan cepat & ramah.';
        let index = 0;
        let isDeleting = false;
        let speed = 40;

        const cursor = document.createElement('span');
        cursor.className = 'typewriter-cursor';
        element.after(cursor);

        function type() {
            if (!isDeleting) {
                if (index < text.length) {
                    element.textContent += text[index];
                    index++;
                    setTimeout(type, speed);
                } else {
                    setTimeout(() => {
                        isDeleting = true;
                        setTimeout(type, speed);
                    }, 4000);
                }
            } else {
                if (index > 0) {
                    element.textContent = text.substring(0, index - 1);
                    index--;
                    setTimeout(type, speed / 2);
                } else {
                    isDeleting = false;
                    setTimeout(type, 1000);
                }
            }
        }

        setTimeout(type, 1500);
    }
    typeWriter();

    /* =============================================
    4. 3D TILT EFFECT ON CARDS
    ============================================= */
    function initTiltEffect() {
        const tiltElements = document.querySelectorAll('.service-card, .portfolio-item');

        tiltElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / centerY * -8;
                const rotateY = (x - centerX) / centerX * 8;

                // Preserve CSS hover transform (translateY) by keeping it in the combined transform
                el.style.transform = `perspective(1000px) translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }
    initTiltEffect();

    /* =============================================
    5. SCROLL REVEAL + COUNTER TRIGGER
    ============================================= */
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const startTime = Date.now();
            
            // Reset to 0 first
            counter.textContent = '0';

            const interval = setInterval(() => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // easeOutCubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * target);
                
                counter.textContent = current;

                if (progress >= 1) {
                    clearInterval(interval);
                    counter.textContent = target + '+';
                }
            }, 16); // ~60fps
        });
    }

    // Reveal sections on scroll + trigger counters when hero appears
    document.querySelectorAll('section').forEach(s => {
        s.style.opacity = '';
        s.style.transform = '';
        s.style.transition = '';
    });

    // Use IntersectionObserver for scroll reveal animations
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-revealed');
                revealObserver.unobserve(entry.target);
                
                // Trigger counters when hero appears
                if (entry.target.id === 'home' && !window.countersAnimated) {
                    animateCounters();
                    window.countersAnimated = true;
                }
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('section').forEach(s => revealObserver.observe(s));



    /* =============================================
    6. TESTIMONIALS SLIDER
    ============================================= */
    const wrapper = document.getElementById('testimonialWrapper');
    if (wrapper) {
        const prevBtn = document.getElementById('prevTestimonial');
        const nextBtn = document.getElementById('nextTestimonial');
        const dotsContainer = document.getElementById('testimonialDots');
        const cards = wrapper.querySelectorAll('.testimonial-card');
        let currentSlide = 0;
        const totalSlides = cards.length;

        if (totalSlides > 0) {
            cards.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(index));
                dotsContainer.appendChild(dot);
            });

            const dots = dotsContainer.querySelectorAll('.dot');

            function goToSlide(index) {
                currentSlide = index;
                wrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
                dots.forEach(d => d.classList.remove('active'));
                dots[currentSlide].classList.add('active');
            }

            function nextSlide() {
                goToSlide((currentSlide + 1) % totalSlides);
            }

            function prevSlide() {
                goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
            }

            nextBtn.addEventListener('click', nextSlide);
            prevBtn.addEventListener('click', prevSlide);

            let autoSlide = setInterval(nextSlide, 5000);

            wrapper.addEventListener('mouseenter', () => clearInterval(autoSlide));
            wrapper.addEventListener('mouseleave', () => {
                autoSlide = setInterval(nextSlide, 5000);
            });

            let touchStartX = 0;
            wrapper.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
                clearInterval(autoSlide);
            }, { passive: true });

            wrapper.addEventListener('touchend', (e) => {
                const diff = touchStartX - e.changedTouches[0].screenX;
                if (Math.abs(diff) > 50) {
                    if (diff > 0) nextSlide();
                    else prevSlide();
                }
                autoSlide = setInterval(nextSlide, 5000);
            }, { passive: true });
        }
    }

    /* =============================================
    7. PORTFOLIO FILTER
    ============================================= */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            portfolioItems.forEach((item, i) => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'none';
                    item.offsetHeight;
                    item.style.animation = `fadeInUp 0.5s ease ${i * 0.1}s both`;
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    /* =============================================
    8. CONTACT FORM (fixed listener leak)
    ============================================= */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        // Set up input validation listeners once (not on every submit)
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', function onInput() {
                if (this.value.trim()) {
                    this.style.borderColor = '';
                }
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    input.style.borderColor = '#ef4444';
                    isValid = false;
                }
            });

            if (!isValid) {
                showFormMessage('Mohon lengkapi semua field', 'error');
                return;
            }

            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
            submitBtn.disabled = true;

            setTimeout(() => {
                showFormMessage('Pesan berhasil dikirim! Kami akan menghubungi Anda segera. Terima kasih!', 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });

        function showFormMessage(msg, type) {
            let messageEl = document.querySelector('.form-message');
            if (!messageEl) {
                messageEl = document.createElement('div');
                messageEl.classList.add('form-message');
                contactForm.appendChild(messageEl);
            }
            messageEl.textContent = msg;
            messageEl.style.cssText = `
                padding: 14px;
                border-radius: 8px;
                margin-top: 16px;
                font-weight: 500;
                font-size: 0.9rem;
                animation: fadeInUp 0.3s ease;
                background: ${type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)'};
                color: ${type === 'success' ? '#34d399' : '#f87171'};
                border: 1px solid ${type === 'success' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'};
                backdrop-filter: blur(10px);
            `;

            setTimeout(() => {
                messageEl.style.opacity = '0';
                messageEl.style.transform = 'translateY(10px)';
                messageEl.style.transition = 'all 0.3s ease';
                setTimeout(() => messageEl.remove(), 300);
            }, 5000);
        }
    }

    /* =============================================
    8.5 SCROLL RESPONSIVE EFFECTS
    ============================================= */
    
    // Scroll Progress Bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.prepend(progressBar);
    
    // Scroll Velocity Sparks
    let lastScrollY = 0;
    let lastSparkTime = 0;
    
    // Parallax orbs
    const parallaxOrbs = document.querySelectorAll('.floating-orb');
    
    window.addEventListener('scroll', () => {
        // Progress bar
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
        
        // Velocity sparks - when scrolling fast
        const velocity = Math.abs(scrollTop - lastScrollY);
        const now = Date.now();
        
        if (velocity > 80 && now - lastSparkTime > 80) {
            lastSparkTime = now;
            const sparkCount = Math.min(Math.floor(velocity / 40), 8);
            
            for (let i = 0; i < sparkCount; i++) {
                const spark = document.createElement('div');
                spark.className = 'scroll-spark';
                
                const colors = ['#00d4ff', '#a855f7', '#3b82f6', '#ec4899', '#22c55e'];
                const color = colors[Math.floor(Math.random() * colors.length)];
                const size = Math.random() * 5 + 2;
                const side = Math.random();
                
                // Varied positions: sometimes on edges, sometimes scattered
                let left, top;
                if (side < 0.3) {
                    // Left edge
                    left = Math.random() * 80;
                    top = Math.random() * window.innerHeight;
                } else if (side < 0.6) {
                    // Right edge
                    left = window.innerWidth - Math.random() * 80;
                    top = Math.random() * window.innerHeight;
                } else {
                    // Scattered across
                    left = Math.random() * window.innerWidth;
                    top = Math.random() * window.innerHeight * 0.8;
                }
                
                spark.style.cssText = `
                    left: ${left}px;
                    top: ${top}px;
                    width: ${size}px;
                    height: ${size}px;
                    background: ${color};
                    box-shadow: 0 0 ${size * 3}px ${color}, 0 0 ${size * 6}px ${color};
                    animation-duration: ${Math.random() * 0.4 + 0.3}s;
                `;
                document.body.appendChild(spark);
                setTimeout(() => spark.remove(), 800);
            }
        }
        
        // Parallax orbs - use marginTop to not override CSS animation's transform
        parallaxOrbs.forEach((orb, i) => {
            const speed = 0.02 + (i * 0.015);
            const yOffset = scrollTop * speed;
            orb.style.marginTop = yOffset + 'px';
        });
        
        lastScrollY = scrollTop;
    }, { passive: true });

    /* =============================================
    9. NAVBAR EFFECTS
    ============================================= */
    const navbar = document.querySelector('.navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        updateActiveNavLink();
    });

    hamburger.addEventListener('click', () => {
        const isActive = !navMenu.classList.contains('active');
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isActive);
        document.body.style.overflow = isActive ? 'hidden' : '';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.removeProperty('overflow');
        });
    });

    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    /* =============================================
    10. BACK TO TOP + SMOOTH SCROLL
    ============================================= */
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('show', window.scrollY > 400);
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    /* =============================================
    11. SHOOTING STARS
    ============================================= */
    function createShootingStars() {
        function createStar() {
            const star = document.createElement('div');
            star.className = 'shooting-star';
            star.style.cssText = `
                top: ${Math.random() * 50}%;
                right: ${Math.random() * 30 + 10}%;
                animation-duration: ${Math.random() * 0.5 + 1}s;
                animation-delay: 0s;
            `;
            document.body.appendChild(star);
            
            setTimeout(() => star.remove(), 2000);
        }

        // Create shooting stars at random intervals
        function scheduleStar() {
            setTimeout(() => {
                createStar();
                scheduleStar();
            }, Math.random() * 8000 + 3000);
        }
        scheduleStar();
    }
    createShootingStars();

    /* =============================================
    12. HERO ICON PARALLAX (mouse + touch)
    ============================================= */
    function moveHeroIcon(x, y) {
        const heroIcon = document.querySelector('.hero-icon');
        if (heroIcon) {
            const rect = heroIcon.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const deltaX = (x - centerX) / 30;
            const deltaY = (y - centerY) / 30;
            heroIcon.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        }
    }

    document.addEventListener('mousemove', (e) => moveHeroIcon(e.clientX, e.clientY));
    document.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            moveHeroIcon(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    console.log('%c🔥 Dijun Service - Dark Mode Activated!', 'color: #3b82f6; font-size: 18px; font-weight: bold;');
    console.log('%c⚡ Animations Powered by Codebuff', 'color: #a855f7; font-size: 14px;');
});
