document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. Dark/Light Theme Switcher
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyElement = document.body;

    // Check for saved theme preference, otherwise use system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
        bodyElement.classList.remove('dark-theme');
        bodyElement.classList.add('light-theme');
    } else {
        bodyElement.classList.add('dark-theme');
        bodyElement.classList.remove('light-theme');
    }

    // Toggle theme on button click
    themeToggleBtn.addEventListener('click', () => {
        if (bodyElement.classList.contains('dark-theme')) {
            bodyElement.classList.remove('dark-theme');
            bodyElement.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            bodyElement.classList.remove('light-theme');
            bodyElement.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
    });

    // ==========================================================================
    // 2. Mobile Menu Toggle
    // ==========================================================================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ==========================================================================
    // 3. Dynamic Typing Effect for Hero Subtitle
    // ==========================================================================
    const subtitleElement = document.querySelector('.dynamic-subtitle');
    const phrases = [
        "Консультант з операцій, аналітики та бізнес-трансформації",
        "Трансформую дані у вимірні бізнес-результати",
        "Масштабую аналітичні моделі та екосистеми",
        "Оптимізую бізнес-процеси та ланцюжки поставок",
        "Закриваю прірву між проблемою та результатом"
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 70;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            subtitleElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 30; // Faster deleting
        } else {
            subtitleElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 60; // Normal typing
        }

        // If typing is finished, pause then start deleting
        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at the end of the phrase
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 400; // Pause before typing next phrase
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start typing animation
    if (subtitleElement) {
        typeEffect();
    }

    // ==========================================================================
    // 4. Animated Counters for Outcomes Section
    // ==========================================================================
    const counters = document.querySelectorAll('.counter');
    const outcomesSection = document.getElementById('outcomes');

    const runCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            const isNegative = target < 0;
            const absoluteTarget = Math.abs(target);
            
            let current = 0;
            const duration = 1500; // Animation duration in milliseconds
            const stepTime = Math.max(Math.floor(duration / absoluteTarget), 15);
            
            const timer = setInterval(() => {
                current += 1;
                
                if (current >= absoluteTarget) {
                    current = absoluteTarget;
                    clearInterval(timer);
                }
                
                // Format the displayed number (e.g. +10 or -18)
                const sign = isNegative ? '-' : '+';
                counter.textContent = `${sign}${current}`;
            }, stepTime);
        });
    };

    // Use IntersectionObserver to start counters when the section is in view
    if (outcomesSection && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runCounters();
                    observer.unobserve(entry.target); // Run only once
                }
            });
        }, { threshold: 0.2 });

        observer.observe(outcomesSection);
    } else {
        // Fallback for browsers without IntersectionObserver support
        runCounters();
    }

    // ==========================================================================
    // 5. Scroll Reveal Animation for all Sections
    // ==========================================================================
    const revealElements = document.querySelectorAll('section, .value-card-item, .timeline-item, .project-mini-card');
    
    // Add CSS initial state for scroll reveal programmatically
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    });

    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealOnScroll.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // ==========================================================================
    // 6. Form Submission Simulation
    // ==========================================================================
    const contactForm = document.getElementById('portfolio-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            
            // Set sending state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Відправка...';
            formStatus.textContent = '';
            formStatus.className = 'form-status';

            // Extract form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simulate server request delay
            setTimeout(() => {
                // Mock success response
                formStatus.textContent = 'Дякую, Олександр! Ваше повідомлення надіслано. Олександр Стеценко зв\'яжеться з вами найближчим часом.';
                formStatus.classList.add('success');
                
                // Clear form
                contactForm.reset();
                
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;

                // Clear success message after 7 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.classList.remove('success');
                }, 7000);

            }, 1500);
        });
    }
});
