// JavaScript code for the web development guide project
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Load theme from localStorage
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.classList.add(currentTheme);

    // Theme toggle functionality
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark');
        const newTheme = body.classList.contains('dark') ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
    });

    // Filtering technologies (example functionality)
    const filterInput = document.getElementById('filter-input');
    const techItems = document.querySelectorAll('.tech-item');

    filterInput.addEventListener('input', () => {
        const filterValue = filterInput.value.toLowerCase();
        techItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(filterValue) ? '' : 'none';
        });
    });

    // Quiz functionality (example)
    const quizButton = document.getElementById('quiz-button');
    quizButton.addEventListener('click', () => {
        alert('Quiz functionality coming soon!');
    });
});