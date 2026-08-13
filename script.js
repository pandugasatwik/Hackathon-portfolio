// Grab the button and the body element from the DOM
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Check if the user already has a saved theme preference in their browser
const currentTheme = localStorage.getItem('theme');

// If they previously chose dark mode, apply it immediately on load
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
}

// Listen for a click on the toggle button
themeToggleBtn.addEventListener('click', () => {
    // Toggle the dark-mode class on the body
    body.classList.toggle('dark-mode');
    
    // Save the new preference to localStorage
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});