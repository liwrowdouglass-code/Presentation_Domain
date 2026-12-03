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

// 3. Envío seguro del formulario sin recargar la página
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';
        formStatus.textContent = '';

        const formData = new FormData(contactForm);

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                formStatus.style.color = '#27ae60';
                formStatus.textContent = '✅ ¡Solicitud enviada! Te contactaré pronto por WhatsApp.';
                contactForm.reset();
            } else {
                formStatus.style.color = '#e74c3c';
                formStatus.textContent = '❌ Hubo un error al enviar. Inténtalo de nuevo.';
            }
        } catch (error) {
            formStatus.style.color = '#e74c3c';
            formStatus.textContent = '❌ Error de conexión. Verifica tu internet.';
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Solicitud';
        }
    });
}