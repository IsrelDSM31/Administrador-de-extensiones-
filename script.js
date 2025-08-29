// Global variables
let extensions = [];
let currentFilter = 'all';
let currentTheme = localStorage.getItem('theme') || 'light';

// DOM elements
const extensionsList = document.getElementById('extensionsList');
const themeToggle = document.getElementById('themeToggle');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    loadExtensions();
    setupEventListeners();
    renderExtensions();
});

// Theme management
function initializeTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
}

// Load extensions from JSON file
async function loadExtensions() {
    try {
        const response = await fetch('./data.json');
        extensions = await response.json();
    } catch (error) {
        console.error('Error loading extensions:', error);
        // Fallback data in case JSON loading fails
        extensions = [
            {
                "logo": "./assets/images/logo-devlens.svg",
                "name": "DevLens",
                "description": "Quickly inspect page layouts and visualize element boundaries.",
                "isActive": true
            },
            {
                "logo": "./assets/images/logo-style-spy.svg",
                "name": "StyleSpy",
                "description": "Instantly analyze and copy CSS from any webpage element.",
                "isActive": true
            },
            {
                "logo": "./assets/images/logo-speed-boost.svg",
                "name": "SpeedBoost",
                "description": "Optimizes browser resource usage to accelerate page loading.",
                "isActive": false
            },
            {
                "logo": "./assets/images/logo-json-wizard.svg",
                "name": "JSONWizard",
                "description": "Formats, validates, and prettifies JSON responses in-browser.",
                "isActive": true
            },
            {
                "logo": "./assets/images/logo-tab-master-pro.svg",
                "name": "TabMaster Pro",
                "description": "Organizes browser tabs into groups and sessions.",
                "isActive": true
            },
            {
                "logo": "./assets/images/logo-viewport-buddy.svg",
                "name": "ViewportBuddy",
                "description": "Simulates various screen resolutions directly within the browser.",
                "isActive": false
            },
            {
                "logo": "./assets/images/logo-markup-notes.svg",
                "name": "Markup Notes",
                "description": "Enables annotation and notes directly onto webpages for collaborative debugging.",
                "isActive": true
            },
            {
                "logo": "./assets/images/logo-grid-guides.svg",
                "name": "GridGuides",
                "description": "Overlay customizable grids and alignment guides on any webpage.",
                "isActive": false
            },
            {
                "logo": "./assets/images/logo-palette-picker.svg",
                "name": "Palette Picker",
                "description": "Instantly extracts color palettes from any webpage.",
                "isActive": true
            },
            {
                "logo": "./assets/images/logo-link-checker.svg",
                "name": "LinkChecker",
                "description": "Scans and highlights broken links on any page.",
                "isActive": true
            },
            {
                "logo": "./assets/images/logo-dom-snapshot.svg",
                "name": "DOM Snapshot",
                "description": "Capture and export DOM structures quickly.",
                "isActive": false
            },
            {
                "logo": "./assets/images/logo-console-plus.svg",
                "name": "ConsolePlus",
                "description": "Enhanced developer console with advanced filtering and logging.",
                "isActive": true
            }
        ];
    }
}

// Setup event listeners
function setupEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const filter = e.target.dataset.filter;
            setActiveFilter(filter);
        });
    });
}

// Filter management
function setActiveFilter(filter) {
    currentFilter = filter;
    
    // Update active button
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        }
    });
    
    renderExtensions();
}

// Toggle extension status
function toggleExtension(index) {
    extensions[index].isActive = !extensions[index].isActive;
    renderExtensions();
}

// Remove extension
function removeExtension(index) {
    const card = document.querySelector(`[data-index="${index}"]`);
    if (card) {
        card.classList.add('removing');
        setTimeout(() => {
            extensions.splice(index, 1);
            renderExtensions();
        }, 300);
    }
}

// Render extensions based on current filter
function renderExtensions() {
    const filteredExtensions = extensions.filter(extension => {
        switch (currentFilter) {
            case 'active':
                return extension.isActive;
            case 'inactive':
                return !extension.isActive;
            default:
                return true;
        }
    });
    
    extensionsList.innerHTML = filteredExtensions.map((extension, index) => {
        const originalIndex = extensions.indexOf(extension);
        return createExtensionCard(extension, originalIndex);
    }).join('');
    
    // Add event listeners to new cards
    addCardEventListeners();
}

// Create extension card HTML
function createExtensionCard(extension, index) {
    const statusClass = extension.isActive ? 'active' : 'inactive';
    const statusText = extension.isActive ? 'Active' : 'Inactive';
    
    return `
        <div class="extension-card" data-index="${index}">
            <div class="extension-header">
                <div class="extension-logo">
                    <img src="${extension.logo}" alt="${extension.name} logo">
                </div>
                <div class="extension-info">
                    <h3 class="extension-name">${extension.name}</h3>
                    <p class="extension-description">${extension.description}</p>
                </div>
            </div>
            <div class="extension-actions">
                <button class="toggle-btn ${statusClass}" data-action="toggle" data-index="${index}">
                    ${statusText}
                </button>
                <button class="remove-btn" data-action="remove" data-index="${index}">
                    Remove
                </button>
            </div>
        </div>
    `;
}

// Add event listeners to extension cards
function addCardEventListeners() {
    // Toggle buttons
    document.querySelectorAll('[data-action="toggle"]').forEach(button => {
        button.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            toggleExtension(index);
        });
    });
    
    // Remove buttons
    document.querySelectorAll('[data-action="remove"]').forEach(button => {
        button.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            removeExtension(index);
        });
    });
}

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any open modals or return focus to main content
        document.activeElement.blur();
    }
});

// Accessibility improvements
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.style.width = '1px';
    announcement.style.height = '1px';
    announcement.style.overflow = 'hidden';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Enhanced toggle function with accessibility
function toggleExtension(index) {
    const extension = extensions[index];
    const wasActive = extension.isActive;
    extension.isActive = !extension.isActive;
    
    const statusText = extension.isActive ? 'activated' : 'deactivated';
    announceToScreenReader(`${extension.name} has been ${statusText}`);
    
    renderExtensions();
}

// Enhanced remove function with accessibility
function removeExtension(index) {
    const extension = extensions[index];
    const card = document.querySelector(`[data-index="${index}"]`);
    
    if (card) {
        card.classList.add('removing');
        announceToScreenReader(`${extension.name} has been removed`);
        
        setTimeout(() => {
            extensions.splice(index, 1);
            renderExtensions();
        }, 300);
    }
}

// Export functions for potential external use
window.ExtensionsManager = {
    toggleExtension,
    removeExtension,
    setActiveFilter,
    toggleTheme,
    getExtensions: () => extensions,
    getCurrentFilter: () => currentFilter,
    getCurrentTheme: () => currentTheme
};
