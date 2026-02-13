document.addEventListener('DOMContentLoaded', function() {
    const galleryContainer = document.getElementById('galleryContainer');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const viewButtons = document.querySelectorAll('.view-btn');
    
    // Дані для галереї
    const galleryItems = [
        {
            id: 1,
            title: "Робот-хірург Da Vinci",
            category: "health",
            description: "Роботизована система для проведення складних хірургічних операцій з високою точністю.",
            image: "images/gallery/gallery1.jpg"
        },
        {
            id: 2,
            title: "Автономний автомобіль Tesla",
            category: "automation",
            description: "Електромобіль з системою автопілоту, що використовує нейронні мережі для навігації.",
            image: "images/gallery/gallery2.jpg"
        },
        {
            id: 3,
            title: "Промисловий робот на виробництві",
            category: "automation",
            description: "Роботизовані руки виконують складання деталей на автомобільному заводі.",
            image: "images/gallery/gallery3.jpg"
        },
        {
            id: 4,
            title: "Дослідження нейронних мереж",
            category: "research",
            description: "Візуалізація роботи глибокої нейронної мережі при розпізнаванні об'єктів.",
            image: "images/gallery/gallery4.jpg"
        },
        {
            id: 5,
            title: "Соціальний робот Pepper",
            category: "robotics",
            description: "Робот, зданий взаємодіяти з людьми, розпізнавати емоції та вести розмови.",
            image: "images/gallery/gallery5.jpg"
        },
        {
            id: 6,
            title: "AI у діагностиці захворювань",
            category: "health",
            description: "Система на основі ШІ аналізує рентгенівські знімки для виявлення патологій.",
            image: "images/gallery/gallery6.jpg"
        },
        {
            id: 7,
            title: "Дрон з комп'ютерним зором",
            category: "research",
            description: "Безпілотний літальний апарат, що використовує ШІ для навігації та аналізу місцевості.",
            image: "images/machine-learning.jpg"
        },
        {
            id: 8,
            title: "Робот-асистент для людей з обмеженнями",
            category: "robotics",
            description: "Роботизована система допомагає людям з обмеженими можливостями у повсякденних завданнях.",
            image: "images/robotics.jpg"
        }
    ];
    
    // Функція для відображення елементів галереї
    function renderGallery(items, viewMode = 'grid') {
        galleryContainer.innerHTML = '';
        galleryContainer.className = `gallery-grid ${viewMode}-view`;
        
        items.forEach(item => {
            const galleryItem = document.createElement('div');
            galleryItem.className = `gallery-item ${viewMode}-view`;
            galleryItem.setAttribute('data-category', item.category);
            
            galleryItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="gallery-img" loading="lazy">
                <div class="gallery-info">
                    <span class="gallery-category">${getCategoryName(item.category)}</span>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            `;
            
            galleryContainer.appendChild(galleryItem);
        });
    }
    
    // Функція для отримання назви категорії
    function getCategoryName(category) {
        const categories = {
            'all': 'Всі',
            'robotics': 'Робототехніка',
            'health': 'Медицина',
            'automation': 'Автоматизація',
            'research': 'Дослідження'
        };
        
        return categories[category] || category;
    }
    
    // Ініціалізація галереї
    renderGallery(galleryItems);
    
    // Фільтрація за категоріями
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Видаляємо активний клас з усіх кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Додаємо активний клас до поточної кнопки
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            if (filterValue === 'all') {
                renderGallery(galleryItems, getCurrentViewMode());
            } else {
                const filteredItems = galleryItems.filter(item => item.category === filterValue);
                renderGallery(filteredItems, getCurrentViewMode());
            }
        });
    });
    
    // Зміна виду галереї (сітка/список)
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Видаляємо активний клас з усіх кнопок
            viewButtons.forEach(btn => btn.classList.remove('active'));
            // Додаємо активний клас до поточної кнопки
            this.classList.add('active');
            
            const viewMode = this.getAttribute('data-view');
            const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
            
            let itemsToRender = galleryItems;
            
            if (activeFilter !== 'all') {
                itemsToRender = galleryItems.filter(item => item.category === activeFilter);
            }
            
            renderGallery(itemsToRender, viewMode);
        });
    });
    
    // Функція для отримання поточного режиму перегляду
    function getCurrentViewMode() {
        const activeViewButton = document.querySelector('.view-btn.active');
        return activeViewButton ? activeViewButton.getAttribute('data-view') : 'grid';
    }
    
    // Ефект збільшення зображення при наведенні
    document.addEventListener('mouseover', function(e) {
        if (e.target.classList.contains('gallery-img')) {
            // Додаємо ефект тільки для grid перегляду
            if (getCurrentViewMode() === 'grid') {
                e.target.style.transform = 'scale(1.05)';
            }
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        if (e.target.classList.contains('gallery-img')) {
            if (getCurrentViewMode() === 'grid') {
                e.target.style.transform = 'scale(1)';
            }
        }
    });
});