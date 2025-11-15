document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('hamburger');
    const body = document.body;
    const navLinks = document.querySelectorAll('.nav-links a');

    if (!btn) return;

    // accesibilidad
    btn.setAttribute('aria-expanded', 'false');

    const toggleNav = () => {
        const open = body.classList.toggle('nav-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleNav();
    });

    // cerrar al clicar un link
    navLinks.forEach(link => link.addEventListener('click', () => {
        body.classList.remove('nav-open');
        btn.setAttribute('aria-expanded', 'false');
    }));

    // cerrar al clicar fuera de la navbar
    document.addEventListener('click', (e) => {
        if (body.classList.contains('nav-open') && !e.target.closest('.navbar')) {
            body.classList.remove('nav-open');
            btn.setAttribute('aria-expanded', 'false');
        }
    });

    // cerrar al redimensionar (vuelve a desktop)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 700) {
            body.classList.remove('nav-open');
            btn.setAttribute('aria-expanded', 'false');
        }
    });
});