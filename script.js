// Simple and reliable theme toggle system
let currentTheme = localStorage.getItem('theme') || 'light';

// Apply theme immediately
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    currentTheme = theme;
    localStorage.setItem('theme', theme);
    
    // Update theme indicator
    const themeIndicator = document.querySelector('.current-theme');
    const themeIcon = document.querySelector('.theme-toggle-icon i');
    
    if (themeIndicator) {
        themeIndicator.textContent = theme === 'dark' ? 'تم تاریک' : 'تم روشن';
    }
    
    if (themeIcon) {
        themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Toggle theme function
function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    // Add transition effect
    const overlay = document.querySelector('.theme-transition-overlay');
    if (overlay) {
        overlay.classList.add('active');
    }
    
    setTimeout(() => {
        applyTheme(newTheme);
        
        setTimeout(() => {
            if (overlay) {
                overlay.classList.remove('active');
            }
        }, 300);
    }, 200);
}

// Keyboard shortcut handler
function handleKeyPress(e) {
    console.log('Key pressed:', e.key, 'Ctrl:', e.ctrlKey); // Debug
    
    if (e.ctrlKey && (e.key === 'b' || e.key === 'B')) {
        e.preventDefault();
        console.log('Ctrl+B detected! Changing theme...'); // Debug
        toggleTheme();
    }
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded, initializing theme system...'); // Debug
    
    // Apply saved theme
    applyTheme(currentTheme);
    
    // Add keyboard event listener
    document.addEventListener('keydown', handleKeyPress);
    
    // Add click event to theme indicator
    const themeIndicator = document.querySelector('.theme-indicator');
    if (themeIndicator) {
        themeIndicator.addEventListener('click', toggleTheme);
    }
    
    // Show keyboard hint
    setTimeout(() => {
        const hint = document.createElement('div');
        hint.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--surface-color);
            border: 1px solid var(--border-color);
            border-radius: 12px;
            padding: 12px 16px;
            box-shadow: var(--shadow-medium);
            z-index: 1000;
            font-size: 0.9rem;
            color: var(--text-secondary);
            max-width: 300px;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s ease;
        `;
        
        hint.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px;">
                <i class="fas fa-keyboard" style="color: var(--primary-color);"></i>
                <span>برای تغییر تم از <kbd style="background: var(--background-color); border: 1px solid var(--border-color); border-radius: 4px; padding: 2px 6px; font-family: monospace; color: var(--primary-color);">Ctrl + B</kbd> استفاده کنید</span>
            </div>
        `;
        
        document.body.appendChild(hint);
        
        // Show hint
        setTimeout(() => {
            hint.style.opacity = '1';
            hint.style.transform = 'translateY(0)';
        }, 100);
        
        // Hide hint after 8 seconds
        setTimeout(() => {
            hint.style.opacity = '0';
            hint.style.transform = 'translateY(20px)';
            setTimeout(() => {
                if (hint.parentNode) {
                    hint.parentNode.removeChild(hint);
                }
            }, 300);
        }, 8000);
    }, 2000);
    
    console.log('Theme system initialized successfully!'); // Debug
});

// Also add event listener to window for better compatibility
window.addEventListener('keydown', handleKeyPress);

// Add some simple animations
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to cards
    document.querySelectorAll('.feature-card, .card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});
