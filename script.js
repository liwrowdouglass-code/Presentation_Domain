// =========================================================
// 1. DICCIONARIO DE IDIOMAS (ESPAÑOL / INGLÉS)
// =========================================================
const translations = {
    es: {
        subtitle: "Desarrollador Web / Desarrollador de videojuegos",
        theme_dark: "🌙 Modo Oscuro",
        theme_light: "☀️ Modo Claro",
        about_title: "Sobre mí",
        about_text: "Soy un desarrollador web, programador técnico y desarrollador de videojuegos.",
        skills_title: "Mis Habilidades",
        skill_csharp: "Programación C#",
        skill_3d: "Diseño 3D",
        gallery_title: "Mi Galería / Proyectos",
        contact_title: "Solicitar un Proyecto",
        contact_desc: "Cuéntame qué necesitas y me pondré en contacto contigo por WhatsApp o correo.",
        label_name: "Tu Nombre:",
        ph_name: "Ej. Carlos Mendoza",
        label_whatsapp: "Tu WhatsApp (con lada):",
        ph_whatsapp: "Ej. +52 55 1234 5678",
        label_service: "Servicio de interés:",
        opt_default: "Selecciona una opción...",
        opt_web: "Desarrollo de Página Web",
        opt_games: "Desarrollo de Videojuegos",
        opt_csharp: "Programación Técnica / C#",
        opt_3d: "Diseño 3D",
        opt_other: "Otro tipo de proyecto",
        label_details: "Detalles del proyecto (opcional):",
        ph_details: "Describe brevemente tu idea...",
        btn_send: "Enviar Solicitud",
        btn_sending: "Enviando...",
        msg_success: "✅ ¡Solicitud enviada! Te contactaré pronto por WhatsApp.",
        msg_error: "❌ Hubo un error al enviar. Inténtalo de nuevo.",
        msg_network: "❌ Error de conexión. Verifica tu internet.",
        footer_text: "© 2026 ElPalacioNegro. Todos los derechos reservados."
    },
    en: {
        subtitle: "Web Developer / Game Developer",
        theme_dark: "🌙 Dark Mode",
        theme_light: "☀️ Light Mode",
        about_title: "About Me",
        about_text: "I am a web developer, technical programmer, and video game developer.",
        skills_title: "My Skills",
        skill_csharp: "C# Programming",
        skill_3d: "3D Design",
        gallery_title: "My Gallery / Projects",
        contact_title: "Request a Project",
        contact_desc: "Tell me what you need and I will get back to you via WhatsApp or email.",
        label_name: "Your Name:",
        ph_name: "e.g. John Doe",
        label_whatsapp: "Your WhatsApp (with country code):",
        ph_whatsapp: "e.g. +1 555 123 4567",
        label_service: "Service of interest:",
        opt_default: "Select an option...",
        opt_web: "Web Development",
        opt_games: "Video Game Development",
        opt_csharp: "Technical Programming / C#",
        opt_3d: "3D Design",
        opt_other: "Other project",
        label_details: "Project details (optional):",
        ph_details: "Briefly describe your idea...",
        btn_send: "Send Request",
        btn_sending: "Sending...",
        msg_success: "✅ Request sent! I will contact you soon via WhatsApp.",
        msg_error: "❌ There was an error sending. Please try again.",
        msg_network: "❌ Connection error. Check your internet.",
        footer_text: "© 2026 ElPalacioNegro. All rights reserved."
    }
};

// Detectar idioma del navegador (si empieza con 'en', inglés; si no, español)
let currentLang = navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es';
const langToggleBtn = document.getElementById('lang-toggle');
const themeToggleBtn = document.getElementById('theme-toggle');

function updateThemeButtonText() {
    if (!themeToggleBtn) return;
    const isDark = document.body.classList.contains('dark-theme');
    themeToggleBtn.textContent = isDark
        ? translations[currentLang].theme_light
        : translations[currentLang].theme_dark;
}

function applyLanguage(lang) {
    // 1. Traducir textos visibles
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // 2. Traducir placeholders de inputs y textarea
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    document.documentElement.lang = lang;
    updateThemeButtonText();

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

// Aplicar idioma inicial al cargar
applyLanguage(currentLang);

// =========================================================
// 2. BOTÓN DE MODO OSCURO
// =========================================================
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        updateThemeButtonText();
    });
}

// =========================================================
// 3. CARRUSEL SWIPER (CON PAUSA AUTOMÁTICA DE VIDEO)
// =========================================================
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
    on: {
        slideChange: function () {
            document.querySelectorAll('.mySwiper video').forEach(video => video.pause());
        }
    }
});

// =========================================================
// 4. ENVÍO SEGURO DEL FORMULARIO (WEB3FORMS)
// =========================================================
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.textContent = translations[currentLang].btn_sending;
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
                formStatus.textContent = translations[currentLang].msg_success;
                contactForm.reset();
            } else {
                formStatus.style.color = '#e74c3c';
                formStatus.textContent = translations[currentLang].msg_error;
            }
        } catch (error) {
            formStatus.style.color = '#e74c3c';
            formStatus.textContent = translations[currentLang].msg_network;
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = translations[currentLang].btn_send;
        }
    });
}