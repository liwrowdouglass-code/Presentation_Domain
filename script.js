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

const translations = {
    es: {
        subtitle: "Desarrollador Web / Desarrollador de videojuegos",
        about_title: "Sobre mí",
        about_text: "Soy un desarrollador web, programador técnico y desarrollador de videojuegos.",
        skills_title: "Mis Habilidades",
        gallery_title: "Mi Galería / Proyectos",
        contact_title: "Solicitar un Proyecto",
        contact_desc: "Cuéntame qué necesitas y me pondré en contacto contigo por WhatsApp o correo.",
        btn_send: "Enviar Solicitud"
    },
    en: {
        subtitle: "Web Developer / Game Developer",
        about_title: "About Me",
        about_text: "I am a web developer, technical programmer, and video game developer.",
        skills_title: "My Skills",
        gallery_title: "My Gallery / Projects",
        contact_title: "Request a Project",
        contact_desc: "Tell me what you need and I will get back to you via WhatsApp or email.",
        btn_send: "Send Request"
    }
};

// Detectar idioma del navegador del visitante (si empieza con 'en', usa inglés; si no, español)
let currentLang = navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es';
const langToggleBtn = document.getElementById('lang-toggle');

function applyLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    document.documentElement.lang = lang;
    if (langToggleBtn) {
        langToggleBtn.textContent = lang === 'es' ? '🌐 EN' : '🌐 ES';
    }
}

if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'es' ? 'en' : 'es';
        applyLanguage(currentLang);
    });
}

// Aplicar al cargar la página
applyLanguage(currentLang);