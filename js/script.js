document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize AOS (Animate on Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });

    // 2. Sticky Navbar & Active Links
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
        });
    }

    // 3. Testimonial Swiper Initialization
    if (document.querySelector('.testimonial-swiper')) {
        const testimonialSwiper = new Swiper('.testimonial-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    }

    // 4. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        // Attempt to find either the old or new header class
        const header = item.querySelector('.faq-question') || item.querySelector('.faq-header');
        
        if(header) {
            header.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all others
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer') || otherItem.querySelector('.faq-body');
                    if(otherAnswer) {
                        otherAnswer.style.display = 'none';
                        otherAnswer.style.maxHeight = null;
                    }
                    const otherIcon = otherItem.querySelector('i');
                    if(otherIcon && otherIcon.classList.contains('fa-minus')) {
                        otherIcon.classList.remove('fa-minus');
                        otherIcon.classList.add('fa-plus');
                    }
                });
                
                // Toggle current
                if(!isActive) {
                    item.classList.add('active');
                    const answer = item.querySelector('.faq-answer') || item.querySelector('.faq-body');
                    if(answer) {
                        if (answer.classList.contains('faq-body')) {
                            // Using max-height for smooth transition
                            answer.style.maxHeight = answer.scrollHeight + 'px';
                        } else {
                            answer.style.display = 'block';
                        }
                    }
                    const icon = item.querySelector('i');
                    if(icon && icon.classList.contains('fa-plus')) {
                        icon.classList.remove('fa-plus');
                        icon.classList.add('fa-minus');
                    }
                }
            });
        }
    });

    // 5. Contact / Trial Form Handle (Mock)
    const trialForm = document.getElementById('trial-form');
    if (trialForm) {
        trialForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('JazakAllah Khair! Your request has been received. Our team will contact you via WhatsApp shortly to schedule your trial class.');
            trialForm.reset();
        });
    }

    // 6. Countdown Timer Logic
    const countdownTimer = document.getElementById('countdown-timer');
    if (countdownTimer) {
        // Set target date (2 days from now for demo, or a fixed date)
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 2);
        targetDate.setHours(targetDate.getHours() + 15);
        
        function updateTimer() {
            const now = new Date().getTime();
            const distance = targetDate - now;
            
            if (distance < 0) {
                countdownTimer.innerHTML = "EXPIRED";
                return;
            }
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            countdownTimer.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }
        
        setInterval(updateTimer, 1000);
        updateTimer(); // Initial call
    }
});
