// Мобільне меню
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Закривати меню при кліку на посилання
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            const icon = menuToggle?.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
    
    // Плавна прокрутка для внутрішніх посилань
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Пропускаємо посилання, що ведуть не до ідентифікаторів
            if (href === '#') return;
            
            // Плавна прокрутка тільки для посилань на цій сторінці
            if (href.startsWith('#') && document.querySelector(href)) {
                e.preventDefault();
                
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Анімація карток при скролі
    const animateOnScroll = function() {
        const cards = document.querySelectorAll('.feature-card, .news-card, .application-card');
        
        cards.forEach(card => {
            const cardPosition = card.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (cardPosition < screenPosition) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Встановлюємо початкові стилі для анімації
    const cards = document.querySelectorAll('.feature-card, .news-card, .application-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    // Викликаємо один раз при завантаженні для елементів, які вже на екрані
    animateOnScroll();
    
    // Відображення поточної дати в футері
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-bottom p');
    
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace(/2023|2024|2025|2026/, currentYear);
    }
    
    // Додавання класу активності для навігації
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinksAll = document.querySelectorAll('.nav-menu a');
    
    navLinksAll.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === 'index.html' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // === НОВИЙ БЛОК: Обробка помилки відео ===
    const videoIframe = document.querySelector('.video-wrapper iframe');
    const videoErrorBlock = document.querySelector('.video-error');

    if (videoIframe && videoErrorBlock) {
        // Перевіряємо, чи iframe завантажився, через таймер
        setTimeout(() => {
            // Якщо iframe не має висоти або ширини — вважаємо, що він "мертвий"
            const rect = videoIframe.getBoundingClientRect();
            if (rect.width <= 10 || rect.height <= 10) {
                // Скоріш за все, відео заблоковане або видалене
                videoIframe.style.display = 'none';
                videoErrorBlock.style.display = 'block';
            }
        }, 3000); // Чекаємо 3 секунди
    }
});