// Altabique Couture - Theme Management
// Handles dark/light theme switching

class ThemeManager {
    constructor() {
        this.themeToggleBtn = document.querySelector('.theme-toggle');
        this.themeKey = 'altabique_theme';
        this.init();
    }

    init() {
        // Load saved theme or use system preference
        this.loadTheme();

        // Set up event listeners
        this.setupEventListeners();

        // Update toggle button icon
        this.updateToggleButton();
    }

    loadTheme() {
        const savedTheme = localStorage.getItem(this.themeKey);
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (savedTheme) {
            this.setTheme(savedTheme);
        } else if (systemPrefersDark) {
            this.setTheme('dark');
        } else {
            this.setTheme('light');
        }
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(this.themeKey, theme);
        this.updateToggleButton();

        // Dispatch event for other components to react to theme change
        window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }

    updateToggleButton() {
        if (!this.themeToggleBtn) return;

        const currentTheme = document.documentElement.getAttribute('data-theme');
        const icon = this.themeToggleBtn.querySelector('i');

        if (icon) {
            if (currentTheme === 'dark') {
                icon.className = 'fas fa-sun';
                this.themeToggleBtn.setAttribute('aria-label', 'Switch to light theme');
                this.themeToggleBtn.setAttribute('title', 'Switch to light theme');
            } else {
                icon.className = 'fas fa-moon';
                this.themeToggleBtn.setAttribute('aria-label', 'Switch to dark theme');
                this.themeToggleBtn.setAttribute('title', 'Switch to dark theme');
            }
        }
    }

    setupEventListeners() {
        // Theme toggle button
        if (this.themeToggleBtn) {
            this.themeToggleBtn.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        // Listen for system theme changes
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', (e) => {
            // Only change if user hasn't set a preference
            if (!localStorage.getItem(this.themeKey)) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }

    // Helper method to get current theme
    getCurrentTheme() {
        return document.documentElement.getAttribute('data-theme') || 'light';
    }

    // Helper method to check if dark mode is active
    isDarkMode() {
        return this.getCurrentTheme() === 'dark';
    }
}

// Initialize theme manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.ThemeManager = new ThemeManager();
});