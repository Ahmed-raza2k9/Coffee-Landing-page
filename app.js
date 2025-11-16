let menuIcon = document.getElementById('icon');
let menuBar = document.getElementById('menu');

menuIcon.addEventListener('click', () => {
    menuBar.classList.toggle('active');
});