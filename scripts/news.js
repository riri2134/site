document.addEventListener('DOMContentLoaded', function() {
    const newsList = document.getElementById('newsList');
    const filterOptions = document.querySelectorAll('.filter-option');
    const searchInput = document.getElementById('newsSearch');
    const searchButton = document.getElementById('searchButton');
    
    // Дані новин
    const newsData = [
        {
            id: 1,
            title: "Нова модель GPT-4 вражає можливостями обробки природної мови",
            excerpt: "Компанія OpenAI представила оновлену версію своєї мовної моделі, яка демонструє покращені можливості у розумінні контексту, генерації тексту та вирішенні складних завдань.",
            category: "research",
            date: "15 червня 2025",
            image: "images/gallery/gallery4.jpg",
            readTime: "4 хв",
            featured: true
        },
        {
            id: 2,
            title: "ШІ у медицині: нова система діагностики раку з точністю 98%",
            excerpt: "Дослідники розробили алгоритм на основі глибокого навчання, що виявляє ранні стадії онкологічних захворювань на основі аналізу медичних зображень.",
            category: "applications",
            date: "10 червня 2025",
            image: "images/gallery/gallery6.jpg",
            readTime: "5 хв",
            featured: true
        },
        {
            id: 3,
            title: "Етика штучного інтелекту: нові принципи розробки від ЄС",
            excerpt: "Європейський Союз представив оновлені етичні принципи розробки та використання штучного інтелекту, акцентуючи увагу на прозорості, справедливості та контролі.",
            category: "ethics",
            date: "5 червня 2025",
            image: "images/ethics.jpg",
            readTime: "6 хв",
            featured: false
        },
        {
            id: 4,
            title: "AI-стартап отримав $50 мільйонів інвестицій для розробки квантового ШІ",
            excerpt: "Молода компанія, що спеціалізується на поєднанні квантових обчислень з штучним інтелектом, залучила значне фінансування для подальших досліджень.",
            category: "business",
            date: "1 червня 2025",
            image: "images/gallery/gallery2.jpg",
            readTime: "3 хв",
            featured: false
        },
        {
            id: 5,
            title: "Нейронні мережі здатні передбачувати кліматичні зміни з високою точністю",
            excerpt: "Дослідження показало, що глибокі нейронні мережі можуть аналізувати великі масиви кліматичних даних та робити точні прогнози на десятиліття вперед.",
            category: "research",
            date: "28 травня 2025",
            image: "images/gallery/gallery1.jpg",
            readTime: "7 хв",
            featured: false
        },
        {
            id: 6,
            title: "ШІ допомагає зменшити споживання енергії на промислових підприємствах",
            excerpt: "Інтелектуальні системи управління енергоспоживанням, засновані на алгоритмах машинного навчання, дозволяють зекономити до 30% енергії.",
            category: "applications",
            date: "22 травня 2025",
            image: "images/gallery/gallery3.jpg",
            readTime: "4 хв",
            featured: false
        },
        {
            id: 7,
            title: "Автономні роботи-доставники починають працювати у великих містах",
            excerpt: "Перші комерційні системи автономної доставки за допомогою роботів впроваджуються у мегаполісах світу, зменшуючи витрати та підвищуючи ефективність.",
            category: "applications",
            date: "18 травня 2025",
            image: "images/robotics.jpg",
            readTime: "5 хв",
            featured: false
        },
        {
            id: 8,
            title: "Новий алгоритм ШІ виявляє кібератаки у реальному часі",
            excerpt: "Система безпеки на основі штучного інтелекту здатна аналізувати мільйони подій на секунду та виявляти аномалії, що вказують на потенційні загрози.",
            category: "research",
            date: "12 травня 2025",
            image: "images/gallery/gallery5.jpg",
            readTime: "6 хв",
            featured: false
        }
    ];
    
    // Функція для отримання назви категорії
    function getCategoryName(category) {
        const categories = {
            'all': 'Всі',
            'research': 'Дослідження',
            'business': 'Бізнес',
            'ethics': 'Етика',
            'applications': 'Застосування'
        };
        
        return categories[category] || category;
    }
    
    // Функція для відображення новин
    function renderNews(items) {
        newsList.innerHTML = '';
        
        items.forEach(item => {
            const newsItem = document.createElement('article');
            newsItem.className = 'news-item';
            newsItem.setAttribute('data-category', item.category);
            
            newsItem.innerHTML = `
                <div class="news-image">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                </div>
                <div class="news-content">
                    <div class="news-meta">
                        <span class="news-category">${getCategoryName(item.category)}</span>
                        <div class="news-date">
                            <i class="far fa-calendar"></i>
                            <span>${item.date}</span>
                            <span class="read-time">• ${item.readTime} читання</span>
                        </div>
                    </div>
                    <h3><a href="#news-${item.id}">${item.title}</a></h3>
                    <p class="news-excerpt">${item.excerpt}</p>
                    <a href="#news-${item.id}" class="read-more">Читати далі →</a>
                </div>
            `;
            
            // Додаємо обробник кліку для читання новини
            const readMoreLink = newsItem.querySelector('.read-more');
            readMoreLink.addEventListener('click', function(e) {
                e.preventDefault();
                showNewsDetails(item);
            });
            
            newsList.appendChild(newsItem);
        });
        
        // Якщо новин немає
        if (items.length === 0) {
            newsList.innerHTML = `
                <div class="no-news">
                    <i class="fas fa-newspaper"></i>
                    <h3>Новин за вашим запитом не знайдено</h3>
                    <p>Спробуйте змінити параметри пошуку або вибрати іншу категорію</p>
                </div>
            `;
        }
    }
    
    // Функція для фільтрації новин
    function filterNews(category, searchQuery = '') {
        let filteredNews = newsData;
        
        // Фільтрація за категорією
        if (category !== 'all') {
            filteredNews = filteredNews.filter(item => item.category === category);
        }
        
        // Пошук за запитом
        if (searchQuery.trim() !== '') {
            const query = searchQuery.toLowerCase();
            filteredNews = filteredNews.filter(item => 
                item.title.toLowerCase().includes(query) || 
                item.excerpt.toLowerCase().includes(query)
            );
        }
        
        return filteredNews;
    }
    
    // Ініціалізація новин
    renderNews(newsData);
    
    // Фільтрація за категоріями
    filterOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Видаляємо активний клас з усіх кнопок
            filterOptions.forEach(btn => btn.classList.remove('active'));
            // Додаємо активний клас до поточної кнопки
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            const searchQuery = searchInput.value;
            
            const filteredNews = filterNews(filterValue, searchQuery);
            renderNews(filteredNews);
        });
    });
    
    // Пошук новин
    function performSearch() {
        const searchQuery = searchInput.value;
        const activeFilter = document.querySelector('.filter-option.active').getAttribute('data-filter');
        
        const filteredNews = filterNews(activeFilter, searchQuery);
        renderNews(filteredNews);
    }
    
    searchButton.addEventListener('click', performSearch);
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Функція для відображення деталей новини
    function showNewsDetails(newsItem) {
        // Створюємо модальне вікно
        const modal = document.createElement('div');
        modal.className = 'news-modal';
        modal.id = `news-modal-${newsItem.id}`;
        
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close" aria-label="Закрити">
                    <i class="fas fa-times"></i>
                </button>
                <div class="modal-header">
                    <span class="news-category">${getCategoryName(newsItem.category)}</span>
                    <h2>${newsItem.title}</h2>
                    <div class="news-meta">
                        <span><i class="far fa-calendar"></i> ${newsItem.date}</span>
                        <span><i class="far fa-clock"></i> ${newsItem.readTime} читання</span>
                    </div>
                </div>
                <div class="modal-body">
                    <div class="news-image-large">
                        <img src="${newsItem.image}" alt="${newsItem.title}" loading="lazy">
                    </div>
                    <div class="news-full-text">
                        <p>${newsItem.excerpt}</p>
                        <p>Це лише короткий опис новини. У повній версії статті ви знайдете детальну інформацію про це дослідження, коментарі експертів та аналіз потенційного впливу на галузь штучного інтелекту.</p>
                        <p>Дослідження показують, що технології штучного інтелекту продовжують стрімко розвиватися, пропонуючи нові рішення для різноманітних галузей. Важливо відстежувати останні тенденції та інновації у цій динамічній сфері.</p>
                        <h3>Основні висновки:</h3>
                        <ul>
                            <li>Технологія демонструє значний потенціал для покращення ефективності</li>
                            <li>Застосування у реальному світі потребує додаткових тестувань</li>
                            <li>Етичні аспекти розробки залишаються важливими</li>
                            <li>Масове впровадження очікується у найближчі роки</li>
                        </ul>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn" onclick="window.print()"><i class="fas fa-print"></i> Друк</button>
                    <button class="btn-secondary share-btn" data-title="${newsItem.title}" data-url="${window.location.href}#news-${newsItem.id}">
                        <i class="fas fa-share-alt"></i> Поділитися
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Додаємо стилі для модального вікна
        const style = document.createElement('style');
        style.textContent = `
            .news-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 2000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.7);
                backdrop-filter: blur(3px);
            }
            
            .modal-content {
                position: relative;
                background-color: white;
                width: 90%;
                max-width: 900px;
                max-height: 90vh;
                border-radius: 8px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
                overflow-y: auto;
                z-index: 2001;
                animation: modalFadeIn 0.3s ease;
            }
            
            @keyframes modalFadeIn {
                from {
                    opacity: 0;
                    transform: translateY(-30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .modal-close {
                position: absolute;
                top: 20px;
                right: 20px;
                background: none;
                border: none;
                font-size: 1.5rem;
                color: var(--text-light);
                cursor: pointer;
                transition: var(--transition);
                z-index: 2002;
            }
            
            .modal-close:hover {
                color: var(--primary-color);
            }
            
            .modal-header {
                padding: 40px 40px 20px;
                border-bottom: 1px solid #eee;
            }
            
            .modal-header h2 {
                margin: 15px 0 10px;
                color: var(--dark-color);
            }
            
            .modal-body {
                padding: 30px 40px;
            }
            
            .news-image-large {
                margin-bottom: 30px;
            }
            
            .news-image-large img {
                width: 100%;
                height: auto;
                border-radius: 8px;
            }
            
            .news-full-text {
                line-height: 1.7;
            }
            
            .news-full-text h3 {
                margin: 25px 0 15px;
                color: var(--dark-color);
            }
            
            .news-full-text ul {
                padding-left: 20px;
                margin-bottom: 20px;
            }
            
            .news-full-text li {
                margin-bottom: 10px;
            }
            
            .modal-footer {
                padding: 20px 40px 40px;
                display: flex;
                gap: 15px;
                border-top: 1px solid #eee;
            }
            
            @media (max-width: 768px) {
                .modal-content {
                    width: 95%;
                }
                
                .modal-header, .modal-body, .modal-footer {
                    padding: 30px 20px;
                }
                
                .modal-footer {
                    flex-direction: column;
                }
            }
        `;
        
        document.head.appendChild(style);
        
        // Закриття модального вікна
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        
        function closeModal() {
            modal.remove();
            style.remove();
        }
        
        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', closeModal);
        
        // Закриття по Escape
        document.addEventListener('keydown', function closeOnEscape(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', closeOnEscape);
            }
        });
        
        // Функціонал поділитися
        const shareBtn = modal.querySelector('.share-btn');
        shareBtn.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            const url = this.getAttribute('data-url');
            
            if (navigator.share) {
                navigator.share({
                    title: title,
                    text: 'Прочитайте цю цікаву новину про штучний інтелект',
                    url: url
                });
            } else {
                // Копіювання посилання у буфер обміну
                navigator.clipboard.writeText(url).then(() => {
                    alert('Посилання скопійовано у буфер обміну!');
                });
            }
        });
    }
    
    // Обробка тегів тем
    const topicTags = document.querySelectorAll('.topic-tag');
    topicTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const topic = this.textContent;
            searchInput.value = topic;
            performSearch();
        });
    });
    
    // Підписка на новини
    const subscribeForm = document.querySelector('.subscribe-form');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email && validateEmail(email)) {
                // Тут буде відправка форми на сервер
                alert(`Дякуємо за підписку! На адресу ${email} будуть надходити останні новини про ШІ.`);
                emailInput.value = '';
            } else {
                alert('Будь ласка, введіть коректну email адресу.');
            }
        });
    }
    
    // Функція для перевірки email
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});