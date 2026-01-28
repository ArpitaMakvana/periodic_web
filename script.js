let currentFilter = 'All';
let funFactsMode = false;

function getCategoryClass(category) {
    const categoryMap = {
        'Alkali Metal': 'alkali-metal',
        'Alkaline Earth Metal': 'alkaline-earth',
        'Transition Metal': 'transition-metal',
        'Post-Transition Metal': 'post-transition',
        'Metalloid': 'metalloid',
        'Non-metal': 'non-metal',
        'Halogen': 'halogen',
        'Noble Gas': 'noble-gas',
        'Lanthanide': 'lanthanide',
        'Actinide': 'actinide'
    };
    return categoryMap[category] || '';
}

function getGridPosition(element) {
    let column = element.group;
    let row = element.period;
    
    if (element.category === 'Lanthanide') {
        column = element.atomicNumber - 54;
        row = 9;
    } else if (element.category === 'Actinide') {
        column = element.atomicNumber - 86;
        row = 10;
    }
    
    return { column, row };
}

function createElementCard(element, index) {
    const card = document.createElement('div');
    card.className = `element ${getCategoryClass(element.category)}`;
    
    const pos = getGridPosition(element);
    card.style.gridColumn = pos.column;
    card.style.gridRow = pos.row;
    
    card.style.animationDelay = `${index * 0.01}s`;
    
    card.innerHTML = `
        <span class="atomic-number">${element.atomicNumber}</span>
        <span class="element-emoji-small">${element.emoji}</span>
        <span class="symbol">${element.symbol}</span>
        <span class="name">${element.name}</span>
    `;
    
    card.addEventListener('click', () => openModal(element));
    
    card.dataset.name = element.name.toLowerCase();
    card.dataset.symbol = element.symbol.toLowerCase();
    card.dataset.atomicNumber = element.atomicNumber;
    card.dataset.category = element.category;
    
    return card;
}

function renderPeriodicTable() {
    const table = document.getElementById('periodicTable');
    table.innerHTML = '';
    
    elementsData.forEach((element, index) => {
        const card = createElementCard(element, index);
        table.appendChild(card);
    });
}

function openModal(element) {
    const modal = document.getElementById('modal');
    
    document.getElementById('modalSymbol').textContent = element.symbol;
    document.getElementById('modalEmoji').textContent = element.emoji;
    document.getElementById('modalName').textContent = element.name;
    document.getElementById('modalAtomicNumber').textContent = element.atomicNumber;
    document.getElementById('modalAtomicMass').textContent = element.atomicMass;
    document.getElementById('modalCategory').textContent = element.category;
    document.getElementById('modalUses').textContent = element.uses;
    document.getElementById('modalFunFact').textContent = element.funFact;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function filterElements(category) {
    currentFilter = category;
    const elements = document.querySelectorAll('.element');
    
    elements.forEach(element => {
        if (category === 'All' || element.dataset.category === category) {
            element.classList.remove('hidden');
        } else {
            element.classList.add('hidden');
        }
    });
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
}

function searchElements(query) {
    const elements = document.querySelectorAll('.element');
    const searchLower = query.toLowerCase().trim();
    
    if (searchLower === '') {
        filterElements(currentFilter);
        return;
    }
    
    elements.forEach(element => {
        const name = element.dataset.name;
        const symbol = element.dataset.symbol;
        const atomicNumber = element.dataset.atomicNumber;
        
        const matches = name.includes(searchLower) || 
                       symbol.includes(searchLower) || 
                       atomicNumber === searchLower;
        
        if (matches && (currentFilter === 'All' || element.dataset.category === currentFilter)) {
            element.classList.remove('hidden');
        } else {
            element.classList.add('hidden');
        }
    });
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

function toggleFunFacts() {
    funFactsMode = !funFactsMode;
    document.body.classList.toggle('fun-facts-mode');
    localStorage.setItem('funFactsMode', funFactsMode);
}

function loadPreferences() {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    const savedFunFactsMode = localStorage.getItem('funFactsMode') === 'true';
    
    if (darkMode) {
        document.body.classList.add('dark-mode');
    }
    
    if (savedFunFactsMode) {
        funFactsMode = true;
        document.body.classList.add('fun-facts-mode');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadPreferences();
    renderPeriodicTable();
    
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        searchElements(e.target.value);
    });
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            filterElements(category);
            searchInput.value = '';
        });
    });
    
    const darkModeToggle = document.getElementById('darkModeToggle');
    darkModeToggle.addEventListener('click', toggleDarkMode);
    
    const funFactsToggle = document.getElementById('funFactsToggle');
    funFactsToggle.addEventListener('click', toggleFunFacts);
    
    const closeBtn = document.querySelector('.close-btn');
    closeBtn.addEventListener('click', closeModal);
    
    const modal = document.getElementById('modal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
});
