// JavaScript enhancements: theme toggle, safe initialization of optional features
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Apply saved theme (defaults to light)
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.classList.add(savedTheme);
    if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', savedTheme === 'dark' ? 'true' : 'false');
    }

    // Theme toggle handler (guarded)
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = body.classList.toggle('dark');
            // ensure only one of light/dark is present
            body.classList.toggle('light', !isDark);
            const newTheme = isDark ? 'dark' : 'light';
            localStorage.setItem('theme', newTheme);
            themeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        });

        // Allow keyboard activation
        themeToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                themeToggle.click();
            }
        });
    }

    // Optional: smooth scroll for in-page anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        });
    });

    // Safe initialization of optional features
    const filterInput = document.getElementById('filter-input');
    const techItems = document.querySelectorAll('.tech-item');
    if (filterInput && techItems.length) {
        filterInput.addEventListener('input', () => {
            const filterValue = filterInput.value.toLowerCase();
            techItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(filterValue) ? '' : 'none';
            });
        });
    }

    const quizButton = document.getElementById('quiz-button');
    if (quizButton) {
        quizButton.addEventListener('click', () => {
            // placeholder for progressive enhancement
            alert('Quiz functionality coming soon!');
        });
    }
});