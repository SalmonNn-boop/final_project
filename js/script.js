// Данные для галереи
const galleryData = [
    {
        id: 1,
        title: "Работа по Taisho x Alice",
        image: "assets/images/gallery/work1.jpg",
        description: "Иллюстрация по мотивам игры Taisho x Alice. Цифровая графика, 2025 год."
    },
    {
        id: 2,
        title: "Работа для Vtube-блогера",
        image: "assets/images/gallery/work2.jpg",
        description: "Иллюстрация на заказ для Vtube-блогера. Цифровая графика, 2025 год."
    },
    {
        id: 3,
        title: "Работа по Date Everything",
        image: "assets/images/gallery/work3.jpg",
        description: "Иллюстрация по мотивам игры Date Everything. Цифровая графика, 2025 год."
    }
];

// Данные мерча
const merchData = [
    { 
        id: 1, 
        name: "Брелок 'Фокс'", 
        category: "keychain", 
        fandom: "BTD", 
        price: 450,
        image: "assets/images/merch/keychain1.jpg",
        description: "Акриловый брелок с персонажем Фокс из игры BTD."
    },
    
    { 
        id: 2, 
        name: "Лента 'Рен'", 
        category: "ribbon", 
        fandom: "BTD", 
        price: 300,
        image: "assets/images/merch/ribbon1.jpg",
        description: "Лента с принтом персонажа Рен из игры BTD."
    },
    
    { 
        id: 3, 
        name: "Лента 'Лоуренс'", 
        category: "ribbon", 
        fandom: "BTD", 
        price: 350,
        image: "assets/images/merch/ribbon2.jpg",
        description: "Лента с принтом персонажа Лоуренс из игры BTD."
    },
    
    { 
        id: 4, 
        name: "Омамори 'Silent Hill F'", 
        category: "omamori", 
        fandom: "SF", 
        price: 600,
        image: "assets/images/merch/omamori1.jpg",
        description: "Брелок-омамори по мотивам игры Silent Hill F."
    },
    
    { 
        id: 5, 
        name: "Значок 'Рен'", 
        category: "pin", 
        fandom: "BTD", 
        price: 250,
        image: "assets/images/merch/pin1.jpg",
        description: "Значок с изображением персонажа Рен из игры BTD."
    },
    
    { 
        id: 6, 
        name: "Значок 'Лоуренс'", 
        category: "pin", 
        fandom: "BTD", 
        price: 250,
        image: "assets/images/merch/pin2.jpg",
        description: "Значок с изображением персонажа Лоуренс из игры BTD."
    },
    
    { 
        id: 7, 
        name: "Стенд 'Рен'", 
        category: "stand", 
        fandom: "14D", 
        price: 800,
        image: "assets/images/merch/stand1.jpg",
        description: "Настольный стенд с персонажем Рен из игры 14 Days With You. Имеет подвижный хвост."
    },
];

// Элементы DOM
const merchGrid = document.querySelector('.merch-grid');
const categoryFilter = document.getElementById('category-filter');
const fandomFilter = document.getElementById('fandom-filter');
const resetFiltersBtn = document.getElementById('reset-filters');
const themeToggle = document.getElementById('theme-toggle');
const modal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const closeModal = document.querySelector('.close-modal');

// Элементы для таблицы
const tableBody = document.querySelector('#products-table tbody');
const sortPriceBtn = document.getElementById('sort-price');
const sortNameBtn = document.getElementById('sort-name');
const resetTableBtn = document.getElementById('reset-table');
const totalItemsSpan = document.getElementById('total-items');

// Переменные состояния
let filteredMerch = [...merchData];
let currentTheme = localStorage.getItem('theme') || 'light';
let tableData = [...merchData];

// Функции для работы с категориями и фандомами
function getCategoryName(category) {
    const categories = {
        'keychain': 'Акриловые брелоки',
        'ribbon': 'Ленты',
        'omamori': 'Омамори',
        'pin': 'Значки',
        'stand': 'Стенды'
    };
    return categories[category] || category;
}

function getFandomName(fandom) {
    const fandoms = {
        'SF': 'Silent Hill F',
        'BTD': 'BTD',
        '14D': '14 Days With You'
    };
    return fandoms[fandom] || fandom;
}

// Рендер мерча в сетке
function renderMerch() {
    merchGrid.innerHTML = '';
    
    if (filteredMerch.length === 0) {
        merchGrid.innerHTML = `
            <div class="no-results">
                <p>Товары не найдены. Попробуйте изменить фильтры.</p>
            </div>
        `;
        return;
    }
    
    filteredMerch.forEach(item => {
        const merchItem = document.createElement('div');
        merchItem.className = 'merch-item';
        merchItem.dataset.id = item.id;
        
        merchItem.innerHTML = `
            <div class="merch-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/250x200?text=Изображение+не+загружено'">
            </div>
            <div class="merch-info">
                <div class="merch-category">${getCategoryName(item.category)}</div>
                <div class="merch-fandom">${getFandomName(item.fandom)}</div>
                <h4 class="merch-name">${item.name}</h4>
                <div class="merch-price">${item.price} руб.</div>
            </div>
        `;
        
        merchGrid.appendChild(merchItem);
        
        merchItem.addEventListener('click', () => {
            openModal(item.image, item.name, item.description);
        });
    });
}

// Фильтрация мерча
function filterMerch() {
    const categoryValue = categoryFilter.value;
    const fandomValue = fandomFilter.value;
    
    filteredMerch = merchData.filter(item => {
        if (categoryValue !== 'all' && item.category !== categoryValue) {
            return false;
        }
        
        if (fandomValue !== 'all' && item.fandom !== fandomValue) {
            return false;
        }
        
        return true;
    });
    
    renderMerch();
}

// Рендер таблицы
function renderTable() {
    tableBody.innerHTML = '';
    
    tableData.forEach((item, index) => {
        const row = document.createElement('tr');
        row.dataset.id = item.id;
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.name}</td>
            <td>${getCategoryName(item.category)}</td>
            <td>${getFandomName(item.fandom)}</td>
            <td>${item.price}</td>
            <td class="table-actions">
                <button class="table-btn view-item" data-id="${item.id}">
                    <i class="fas fa-eye"></i> Просмотр
                </button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
    
    updateTableStats();
    
    // Добавляем обработчики для кнопок в таблице
    document.querySelectorAll('.view-item').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const itemId = parseInt(e.target.closest('.view-item').dataset.id);
            const item = merchData.find(item => item.id === itemId);
            if (item) {
                openModal(item.image, item.name, item.description);
            }
        });
    });
    
    // Обработчики для строк таблицы
    document.querySelectorAll('#products-table tbody tr').forEach(row => {
        row.addEventListener('click', (e) => {
            if (!e.target.classList.contains('table-btn') && !e.target.closest('.table-btn')) {
                const itemId = parseInt(row.dataset.id);
                const item = merchData.find(item => item.id === itemId);
                if (item) {
                    openModal(item.image, item.name, item.description);
                }
            }
        });
    });
}

// Обновление статистики таблицы
function updateTableStats() {
    totalItemsSpan.textContent = tableData.length;
}

// Сортировка таблицы по цене
function sortTableByPrice() {
    tableData.sort((a, b) => a.price - b.price);
    renderTable();
}

// Сортировка таблицы по названию
function sortTableByName() {
    tableData.sort((a, b) => a.name.localeCompare(b.name));
    renderTable();
}

// Сброс таблицы
function resetTable() {
    tableData = [...merchData];
    renderTable();
}

// Тема
function initTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (currentTheme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Модальное окно
function openModal(imageSrc, title, description) {
    modalImage.src = imageSrc;
    modalImage.alt = title;
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModalFunc() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Обработчики для галереи
function setupGalleryClick() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            const galleryItem = galleryData[index];
            if (galleryItem) {
                openModal(galleryItem.image, galleryItem.title, galleryItem.description);
            }
        });
    });
}

// Навигация
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Удаляем активный класс у всех ссылок
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Добавляем активный класс к текущей ссылке
            link.classList.add('active');
            
            // Прокрутка к секции
            const targetId = link.getAttribute('href');
            if (targetId !== '#') {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Фильтры мерча
    categoryFilter.addEventListener('change', filterMerch);
    fandomFilter.addEventListener('change', filterMerch);
    
    resetFiltersBtn.addEventListener('click', () => {
        categoryFilter.value = 'all';
        fandomFilter.value = 'all';
        filterMerch();
    });
    
    // Переключение темы
    themeToggle.addEventListener('click', toggleTheme);
    
    // Модальное окно
    closeModal.addEventListener('click', closeModalFunc);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
    
    // Закрытие модального окна по Esc
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModalFunc();
        }
    });
    
    // Таблица
    sortPriceBtn.addEventListener('click', sortTableByPrice);
    sortNameBtn.addEventListener('click', sortTableByName);
    resetTableBtn.addEventListener('click', resetTable);
    
    // Навигация
    setupNavigation();
}

// Инициализация приложения
function initApp() {
    // Инициализация темы
    initTheme();
    
    // Рендер начальных данных
    renderMerch();
    renderTable();
    
    // Обработчики для галереи
    setupGalleryClick();
    
    // Обработчики событий
    setupEventListeners();
    
    console.log('Приложение инициализировано!');
}

// Запуск приложения при загрузке DOM
document.addEventListener('DOMContentLoaded', initApp);