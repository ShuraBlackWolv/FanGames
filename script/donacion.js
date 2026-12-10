const modalDescarga = document.getElementById('modal-descarga');
const modalCerrar = document.getElementById('modal-cerrar');
const modalTitulo = document.getElementById('modal-juego-titulo');
const modalLinkDescarga = document.getElementById('modal-link-descarga');

document.querySelectorAll('.btn-descarga-modal').forEach(enlace => {
    enlace.addEventListener('click', (e) => {
        e.preventDefault();
        const urlReal = enlace.getAttribute('href');
        const nombreJuego = enlace.getAttribute('data-juego') || 'Descargar archivo';

        if (modalTitulo) modalTitulo.textContent = nombreJuego;
        if (modalLinkDescarga) modalLinkDescarga.setAttribute('href', urlReal);
        if (modalDescarga) {
            modalDescarga.classList.add('activo');
            modalDescarga.setAttribute('aria-hidden', 'false');
        }
    });
});

function cerrarModal() {
    if (!modalDescarga) return;
    modalDescarga.classList.remove('activo');
    modalDescarga.setAttribute('aria-hidden', 'true');
}

if (modalCerrar) modalCerrar.addEventListener('click', cerrarModal);
if (modalLinkDescarga) modalLinkDescarga.addEventListener('click', cerrarModal);

if (modalDescarga) {
    modalDescarga.addEventListener('click', (e) => {
        if (e.target === modalDescarga) cerrarModal();
    });
}