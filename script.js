// 1. Funcionalidad del Botón de Modo Oscuro
const themeToggleBtn = document.getElementById('theme-toggle');

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');

        if (document.body.classList.contains('dark-theme')) {
            themeToggleBtn.textContent = '☀️ Modo Claro';
        } else {
            themeToggleBtn.textContent = '🌙 Modo Oscuro';
        }
    });
}

// 2. Inicialización del Carrusel Swiper
const swiper = new Swiper('.mySwiper', {
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {   
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});