const templates = [
    {
        id: 1,
        title: "Invitación de Cumpleaños Floral",
        category: "Impresión",
        imageClass: "gradient-1",
        isPro: false,
        format: "Invitación (Vertical)",
        style: "Minimalista",
        theme: "Negocios",
        price: "Gratis",
        color: "#FF9A9E"
    },
    {
        id: 2,
        title: "Post de Instagram Moderno",
        category: "Social Media",
        imageClass: "gradient-2",
        isPro: true,
        format: "Post de Instagram",
        style: "Moderno",
        theme: "Marketing",
        price: "Pro",
        color: "#84fab0"
    },
    {
        id: 3,
        title: "Presentación Corporativa",
        category: "Negocios",
        imageClass: "gradient-3",
        isPro: false,
        format: "Presentación (16:9)",
        style: "Corporativo",
        theme: "Negocios",
        price: "Gratis",
        color: "#a1c4fd"
    },
    {
        id: 4,
        title: "Flyer de Evento Musical",
        category: "Marketing",
        imageClass: "gradient-4",
        isPro: true,
        format: "Flyer (A4)",
        style: "Colorido",
        theme: "Eventos",
        price: "Pro",
        color: "#f093fb"
    },
    {
        id: 5,
        title: "Curriculum Vitae Profesional",
        category: "Docs",
        imageClass: "gradient-5",
        isPro: false,
        format: "Documento A4",
        style: "Profesional",
        theme: "Educación",
        price: "Gratis",
        color: "#cfd9df"
    },
    {
        id: 6,
        title: "Banner para YouTube",
        category: "Video",
        imageClass: "gradient-6",
        isPro: true,
        format: "Banner",
        style: "Ilustrativo",
        theme: "Social Media",
        price: "Pro",
        color: "#fbc2eb"
    },
    {
        id: 7,
        title: "Tarjeta de Visita Elegante",
        category: "Impresión",
        imageClass: "gradient-1",
        isPro: false,
        format: "Tarjeta",
        style: "Elegante",
        theme: "Negocios",
        price: "Gratis",
        color: "#FF9A9E"
    },
    {
        id: 8,
        title: "Infografía Educativa",
        category: "Educación",
        imageClass: "gradient-2",
        isPro: true,
        format: "Infografía",
        style: "Informativo",
        theme: "Educación",
        price: "Pro",
        color: "#84fab0"
    }
];

// DOM Elements
const searchInput = document.querySelector('.search-bar input');
const categoryItems = document.querySelectorAll('.category-item');
const filterCheckboxes = document.querySelectorAll('.checkbox-container input');
const colorCircles = document.querySelectorAll('.color-circle');
const templatesGrid = document.querySelector('.templates-grid'); // Targeting the first one for now, or we need a unified container

// State
let currentFilters = {
    search: "",
    category: "all",
    format: [],
    style: [],
    theme: [],
    price: [],
    color: ""
};

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    renderTemplates(templates);
    setupEventListeners();
});

function renderTemplates(data) {
    // For this demo, we'll populate the "Recomendado para ti" section primarily
    // In a real app, we might distribute them or have a single main grid
    const grid = document.querySelector('#recommended-grid');
    if (!grid) return;

    grid.innerHTML = '';

    if (data.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--gray-500);">No se encontraron plantillas.</p>';
        return;
    }

    data.forEach(template => {
        const card = document.createElement('div');
        card.className = 'template-card';
        card.innerHTML = `
            <div class="card-image ${template.imageClass}">
                <div class="card-overlay">
                    <button class="use-template-btn">Personalizar</button>
                </div>
                ${template.isPro ? '<div class="pro-badge"><i class="fa-solid fa-crown"></i></div>' : ''}
            </div>
            <div class="card-info">
                <h4>${template.title}</h4>
                <p>${template.category}</p>
            </div>
        `;
        grid.appendChild(card);
    });
}

function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', (e) => {
        currentFilters.search = e.target.value.toLowerCase();
        applyFilters();
    });

    // Categories
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            categoryItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const categoryName = item.dataset.category;
            currentFilters.category = categoryName;
            applyFilters();
        });
    });

    // Sidebar Filters (Checkboxes)
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const group = e.target.closest('.filter-options').id;
            const value = e.target.value;
            const type = group.replace('-filters', ''); // format, style, theme, price

            if (e.target.checked) {
                if (!currentFilters[type]) currentFilters[type] = [];
                currentFilters[type].push(value);
            } else {
                currentFilters[type] = currentFilters[type].filter(item => item !== value);
            }
            applyFilters();
        });
    });

    // Color Filters
    colorCircles.forEach(circle => {
        circle.addEventListener('click', () => {
            // Toggle active state visual (optional, can add a border or checkmark)
            colorCircles.forEach(c => c.style.transform = 'scale(1)');

            const color = circle.dataset.color;
            if (currentFilters.color === color) {
                currentFilters.color = ""; // Deselect
            } else {
                currentFilters.color = color;
                circle.style.transform = 'scale(1.2)';
            }
            applyFilters();
        });
    });
}

function applyFilters() {
    let filtered = templates;

    // Search Filter
    if (currentFilters.search) {
        filtered = filtered.filter(t => t.title.toLowerCase().includes(currentFilters.search));
    }

    // Category Filter
    if (currentFilters.category && currentFilters.category !== "all") {
        filtered = filtered.filter(t => t.category === currentFilters.category);
    }

    // Sidebar Filters
    ['format', 'style', 'theme', 'price'].forEach(filterType => {
        if (currentFilters[filterType] && currentFilters[filterType].length > 0) {
            filtered = filtered.filter(t => currentFilters[filterType].includes(t[filterType]));
        }
    });

    // Color Filter
    if (currentFilters.color) {
        // In a real app, this would be fuzzy matching or predefined tags. 
        // For now, exact match on hex or we can add a 'color' property to mock data.
        filtered = filtered.filter(t => t.color === currentFilters.color);
    }

    renderTemplates(filtered);
}
