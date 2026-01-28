// DOM Elements
const periodicTable = document.getElementById('periodicTable');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const darkModeToggle = document.getElementById('darkModeToggle');
const funFactsToggle = document.getElementById('funFactsToggle');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('elementModal');
const modalClose = document.getElementById('modalClose');
const modalOverlay = modal.querySelector('.modal-overlay');
const loadingAnimation = document.getElementById('loadingAnimation');

// Global State
let currentFilter = 'all';
let searchTerm = '';
let showFunFacts = false;
let isDarkMode = false;

// Initialize the application
function init() {
    setupEventListeners();
    loadUserPreferences();
    renderElements();
    showLoadingAnimation();
    
    // Set initial theme
    if (isDarkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        darkModeToggle.checked = true;
    }
}

// Setup all event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    clearSearchBtn.addEventListener('click', clearSearch);
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => handleFilterChange(btn));
    });
    
    // Toggle switches
    darkModeToggle.addEventListener('change', handleDarkModeToggle);
    funFactsToggle.addEventListener('change', handleFunFactsToggle);
    
    // Modal functionality
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    
    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Prevent modal content clicks from closing modal
    const modalContent = modal.querySelector('.modal-content');
    modalContent.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

// Load user preferences from localStorage
function loadUserPreferences() {
    const savedDarkMode = localStorage.getItem('periodicTableDarkMode');
    const savedFunFacts = localStorage.getItem('periodicTableFunFacts');
    
    if (savedDarkMode !== null) {
        isDarkMode = JSON.parse(savedDarkMode);
    }
    
    if (savedFunFacts !== null) {
        showFunFacts = JSON.parse(savedFunFacts);
        funFactsToggle.checked = showFunFacts;
    }
}

// Save user preferences to localStorage
function savePreferences() {
    localStorage.setItem('periodicTableDarkMode', JSON.stringify(isDarkMode));
    localStorage.setItem('periodicTableFunFacts', JSON.stringify(showFunFacts));
}

// Handle search functionality
function handleSearch(e) {
    searchTerm = e.target.value.toLowerCase().trim();
    
    // Show/hide clear button
    clearSearchBtn.style.display = searchTerm ? 'block' : 'none';
    
    // Filter and update display
    filterAndDisplayElements();
}

// Clear search
function clearSearch() {
    searchInput.value = '';
    searchTerm = '';
    clearSearchBtn.style.display = 'none';
    filterAndDisplayElements();
}

// Handle filter button clicks
function handleFilterChange(clickedBtn) {
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    clickedBtn.classList.add('active');
    
    // Update current filter
    currentFilter = clickedBtn.dataset.category;
    
    // Filter and display elements
    filterAndDisplayElements();
}

// Handle dark mode toggle
function handleDarkModeToggle(e) {
    isDarkMode = e.target.checked;
    
    if (isDarkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    
    savePreferences();
}

// Handle fun facts toggle
function handleFunFactsToggle(e) {
    showFunFacts = e.target.checked;
    savePreferences();
    
    // If modal is open, update the content
    if (modal.classList.contains('active')) {
        updateModalContent(currentElement);
    }
}

// Show loading animation
function showLoadingAnimation() {
    loadingAnimation.classList.remove('hidden');
    
    // Hide loading animation after elements are rendered
    setTimeout(() => {
        loadingAnimation.classList.add('hidden');
    }, 2000);
}

// Render all elements
function renderElements() {
    periodicTable.innerHTML = '';
    
    elementsData.forEach((element, index) => {
        const elementDiv = createElementDiv(element);
        periodicTable.appendChild(elementDiv);
        
        // Staggered animation delay
        setTimeout(() => {
            elementDiv.classList.add('fade-in');
        }, index * 50);
    });
}

// Create individual element div
function createElementDiv(element) {
    const elementDiv = document.createElement('div');
    elementDiv.className = `element category-${element.category}`;
    elementDiv.dataset.element = JSON.stringify(element);
    
    const position = getElementPosition(element.atomicNumber);
    elementDiv.style.gridRow = position.row;
    elementDiv.style.gridColumn = position.col;
    
    const emoji = getElementEmoji(element.category);
    
    elementDiv.innerHTML = `
        <div class="element-atomic-number">${element.atomicNumber}</div>
        <div class="element-symbol">${element.symbol}</div>
        <div class="element-name">${element.name}</div>
        <div class="element-emoji">${emoji}</div>
    `;
    
    // Add click event listener
    elementDiv.addEventListener('click', () => openModal(element));
    
    return elementDiv;
}

// Filter and display elements based on search and category filter
function filterAndDisplayElements() {
    const elements = periodicTable.querySelectorAll('.element');
    
    elements.forEach(elementDiv => {
        const element = JSON.parse(elementDiv.dataset.element);
        
        const matchesSearch = !searchTerm || 
            element.name.toLowerCase().includes(searchTerm) ||
            element.symbol.toLowerCase().includes(searchTerm) ||
            element.atomicNumber.toString().includes(searchTerm);
        
        const matchesFilter = currentFilter === 'all' || 
            element.category === currentFilter;
        
        if (matchesSearch && matchesFilter) {
            elementDiv.classList.remove('hidden');
        } else {
            elementDiv.classList.add('hidden');
        }
    });
}

// Modal functionality
let currentElement = null;

function openModal(element) {
    currentElement = element;
    updateModalContent(element);
    modal.classList.add('active');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Add subtle sound effect (optional)
    playClickSound();
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    currentElement = null;
}

function updateModalContent(element) {
    const modalEmoji = document.getElementById('modalEmoji');
    const modalTitle = document.getElementById('modalTitle');
    const modalAtomicNumber = document.getElementById('modalAtomicNumber');
    const modalCategory = document.getElementById('modalCategory');
    const modalAtomicMass = document.getElementById('modalAtomicMass');
    const modalPeriod = document.getElementById('modalPeriod');
    const modalGroup = document.getElementById('modalGroup');
    const modalUses = document.getElementById('modalUses');
    const modalFunFacts = document.getElementById('modalFunFacts');
    
    const emoji = getElementEmoji(element.category);
    
    // Update content
    modalEmoji.textContent = emoji;
    modalTitle.textContent = `${element.name} (${element.symbol})`;
    modalAtomicNumber.textContent = element.atomicNumber;
    modalCategory.textContent = formatCategoryName(element.category);
    modalAtomicMass.textContent = element.atomicMass;
    modalPeriod.textContent = element.period;
    modalGroup.textContent = element.group;
    modalUses.textContent = element.uses;
    
    // Toggle between fun facts and standard info
    if (showFunFacts) {
        modalFunFacts.textContent = element.funFact;
    } else {
        modalFunFacts.textContent = `Additional information about ${element.name} and its properties.`;
    }
}

function formatCategoryName(category) {
    return category.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

// Play click sound effect (Web Audio API)
function playClickSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        // Silently fail if audio context is not supported
    }
}

// Debounce function for search optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounced search
const debouncedSearch = debounce(handleSearch, 300);
searchInput.removeEventListener('input', handleSearch);
searchInput.addEventListener('input', debouncedSearch);

// Utility function to get element position (matching data.js)
function getElementPosition(atomicNumber) {
    const positions = {
        1: { row: 1, col: 1 },
        2: { row: 1, col: 18 },
        3: { row: 2, col: 1 }, 4: { row: 2, col: 13 },
        5: { row: 2, col: 14 }, 6: { row: 2, col: 15 }, 7: { row: 2, col: 16 }, 8: { row: 2, col: 17 }, 9: { row: 2, col: 18 },
        10: { row: 2, col: 18 }, 11: { row: 3, col: 1 }, 12: { row: 3, col: 2 }, 13: { row: 3, col: 13 }, 14: { row: 3, col: 14 }, 15: { row: 3, col: 15 }, 16: { row: 3, col: 16 }, 17: { row: 3, col: 17 }, 18: { row: 3, col: 18 },
        19: { row: 4, col: 1 }, 20: { row: 4, col: 2 }, 21: { row: 4, col: 3 }, 22: { row: 4, col: 4 }, 23: { row: 4, col: 5 }, 24: { row: 4, col: 6 }, 25: { row: 4, col: 7 }, 26: { row: 4, col: 8 }, 27: { row: 4, col: 9 }, 28: { row: 4, col: 10 }, 29: { row: 4, col: 11 }, 30: { row: 4, col: 12 }, 31: { row: 4, col: 13 }, 32: { row: 4, col: 14 }, 33: { row: 4, col: 15 }, 34: { row: 4, col: 16 }, 35: { row: 4, col: 17 }, 36: { row: 4, col: 18 },
        37: { row: 5, col: 1 }, 38: { row: 5, col: 2 }, 39: { row: 5, col: 3 }, 40: { row: 5, col: 4 }, 41: { row: 5, col: 5 }, 42: { row: 5, col: 6 }, 43: { row: 5, col: 7 }, 44: { row: 5, col: 8 }, 45: { row: 5, col: 9 }, 46: { row: 5, col: 10 }, 47: { row: 5, col: 11 }, 48: { row: 5, col: 12 }, 49: { row: 5, col: 13 }, 50: { row: 5, col: 14 }, 51: { row: 5, col: 15 }, 52: { row: 5, col: 16 }, 53: { row: 5, col: 17 }, 54: { row: 5, col: 18 },
        55: { row: 6, col: 1 }, 56: { row: 6, col: 2 }, 57: { row: 6, col: 3 }, 58: { row: 6, col: 3 }, 59: { row: 6, col: 3 }, 60: { row: 6, col: 3 }, 61: { row: 6, col: 3 }, 62: { row: 6, col: 3 }, 63: { row: 6, col: 3 }, 64: { row: 6, col: 3 }, 65: { row: 6, col: 3 }, 66: { row: 6, col: 3 }, 67: { row: 6, col: 3 }, 68: { row: 6, col: 3 }, 69: { row: 6, col: 3 }, 70: { row: 6, col: 3 }, 71: { row: 6, col: 3 }, 72: { row: 6, col: 4 }, 73: { row: 6, col: 5 }, 74: { row: 6, col: 6 }, 75: { row: 6, col: 7 }, 76: { row: 6, col: 8 }, 77: { row: 6, col: 9 }, 78: { row: 6, col: 10 }, 79: { row: 6, col: 11 }, 80: { row: 6, col: 12 }, 81: { row: 6, col: 13 }, 82: { row: 6, col: 14 }, 83: { row: 6, col: 15 }, 84: { row: 6, col: 16 }, 85: { row: 6, col: 17 }, 86: { row: 6, col: 18 },
        87: { row: 7, col: 1 }, 88: { row: 7, col: 2 }, 89: { row: 7, col: 3 }, 90: { row: 7, col: 3 }, 91: { row: 7, col: 3 }, 92: { row: 7, col: 3 }, 93: { row: 7, col: 3 }, 94: { row: 7, col: 3 }, 95: { row: 7, col: 3 }, 96: { row: 7, col: 3 }, 97: { row: 7, col: 3 }, 98: { row: 7, col: 3 }, 99: { row: 7, col: 3 }, 100: { row: 7, col: 3 }, 101: { row: 7, col: 3 }, 102: { row: 7, col: 3 }, 103: { row: 7, col: 3 }, 104: { row: 7, col: 4 }, 105: { row: 7, col: 5 }, 106: { row: 7, col: 6 }, 107: { row: 7, col: 7 }, 108: { row: 7, col: 8 }, 109: { row: 7, col: 9 }, 110: { row: 7, col: 10 }, 111: { row: 7, col: 11 }, 112: { row: 7, col: 12 }, 113: { row: 7, col: 13 }, 114: { row: 7, col: 14 }, 115: { row: 7, col: 15 }, 116: { row: 7, col: 16 }, 117: { row: 7, col: 17 }, 118: { row: 7, col: 18 }
    };
    return positions[atomicNumber] || { row: 1, col: 1 };
}

// Utility function to get element emoji (matching data.js)
function getElementEmoji(category) {
    const categoryEmojis = {
        'alkali metal': '⚡',
        'alkaline earth metal': '🌟',
        'transition metal': '🔧',
        'post-transition metal': '🔩',
        'metalloid': '💎',
        'nonmetal': '🌿',
        'halogen': '🔥',
        'noble gas': '✨',
        'lanthanide': '⭐',
        'actinide': '⚛️'
    };
    return categoryEmojis[category] || '🧪';
}

// Keyboard navigation for accessibility
document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('active')) {
        if (e.key === 'Tab') {
            trapFocus(e);
        }
    }
});

// Trap focus within modal
function trapFocus(e) {
    const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey) {
        if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
        }
    } else {
        if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
        }
    }
}

// Add smooth scrolling for mobile
function addSmoothScrolling() {
    const container = document.querySelector('.periodic-table-container');
    let isDown = false;
    let startX;
    let scrollLeft;
    
    container.addEventListener('mousedown', (e) => {
        isDown = true;
        container.style.cursor = 'grabbing';
        startX = e.pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
    });
    
    container.addEventListener('mouseleave', () => {
        isDown = false;
        container.style.cursor = 'grab';
    });
    
    container.addEventListener('mouseup', () => {
        isDown = false;
        container.style.cursor = 'grab';
    });
    
    container.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - container.offsetLeft;
        const walk = (x - startX) * 2;
        container.scrollLeft = scrollLeft - walk;
    });
    
    // Touch events for mobile
    container.addEventListener('touchstart', (e) => {
        startX = e.touches[0].pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
    });
    
    container.addEventListener('touchmove', (e) => {
        if (!startX) return;
        const x = e.touches[0].pageX - container.offsetLeft;
        const walk = (x - startX) * 2;
        container.scrollLeft = scrollLeft - walk;
    });
}

// Initialize smooth scrolling
addSmoothScrolling();

// Error handling for failed element rendering
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// Performance optimization: Lazy load modal content
function preloadModalContent(element) {
    // Preload any heavy content if needed
    console.log('Preloading content for:', element.name);
}

// Add animation to elements on hover
function addElementHoverEffects() {
    const elements = document.querySelectorAll('.element');
    
    elements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.transform = 'scale(1.05) translateY(-5px)';
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'scale(1) translateY(0)';
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + F to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Escape to clear search
    if (e.key === 'Escape' && document.activeElement === searchInput) {
        clearSearch();
    }
});

// Add resize handler for responsive adjustments
window.addEventListener('resize', debounce(() => {
    // Any responsive adjustments needed
    console.log('Window resized');
}, 250));

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        init,
        handleSearch,
        handleFilterChange,
        openModal,
        closeModal
    };
}