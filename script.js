const closeButton = document.getElementById('nav_close');
const toggleButton = document.getElementById('nav_toggle');
const navMenu = document.getElementById('nav_menu')

closeButton.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
});

toggleButton.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
});
