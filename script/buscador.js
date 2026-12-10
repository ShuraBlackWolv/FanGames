const inputBuscador = document.getElementById('buscador-input');
const btnBuscador = document.getElementById('buscador-btn');
const cajaResultados = document.getElementById('search-results');

// Catálogo base para páginas que no tienen las tarjetas del index (alice.html, grimm.html, royal.html)
const catalogoRespaldo = [
    {
        titulo: 'Alicia Inversa',
        compania: 'Genius INC',
        img: 'img/catalogo/aliciainversa.jpg',
        url: 'alice.html'
    },
    {
        titulo: "Grimm's Princess",
        compania: 'Genius INC',
        img: 'img/catalogo/grimmsprincess.png',
        url: 'grimm.html'
    },
    {
        titulo: 'My Royal Guardian',
        compania: 'Genius INC',
        img: 'img/catalogo/myroyalguardian.jpg',
        url: 'royal.html'
    }
];

const tarjetasDOM = Array.from(document.querySelectorAll('.card-producto'));

const juegos = tarjetasDOM.length > 0
    ? tarjetasDOM.map(card => ({
        titulo: card.querySelector('h2')?.textContent.trim() || '',
        compania: card.querySelector('.compañia')?.textContent.trim() || '',
        img: card.querySelector('img')?.getAttribute('src') || '',
        url: card.querySelector('a.enlace')?.getAttribute('href') || '#'
    }))
    : catalogoRespaldo;

function renderResultados(termino) {
    if (!inputBuscador || !cajaResultados) return;

    const limpio = (termino || '').trim().toLowerCase();
    if (!limpio) {
        cajaResultados.classList.remove('visible');
        cajaResultados.innerHTML = '';
        return;
    }

    const coincidencias = juegos.filter(j =>
        j.titulo.toLowerCase().includes(limpio) ||
        j.compania.toLowerCase().includes(limpio)
    );

    if (coincidencias.length === 0) {
        cajaResultados.innerHTML = `<div class="search-empty">Sin resultados</div>`;
    } else {
        cajaResultados.innerHTML = coincidencias.map(juego => `
            <a class="search-result-item" href="${juego.url}">
                <img src="${juego.img}" alt="${juego.titulo}">
                <div class="search-result-info">
                    <span class="search-result-title">${juego.titulo}</span>
                    <span class="search-result-sub">${juego.compania}</span>
                </div>
            </a>
        `).join('');
    }

    cajaResultados.classList.add('visible');
}

if (inputBuscador) {
    inputBuscador.addEventListener('input', (e) => renderResultados(e.target.value));
    inputBuscador.addEventListener('focus', (e) => renderResultados(e.target.value));
}

if (btnBuscador && inputBuscador) {
    btnBuscador.addEventListener('click', () => renderResultados(inputBuscador.value));
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper') && cajaResultados) {
        cajaResultados.classList.remove('visible');
    }

});
document.querySelectorAll('.enlace-correo').forEach(enlace => {
    const esMovil = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || window.innerWidth <= 768;

    if (!esMovil) {
        enlace.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=b00ks.fanss@gmail.com&su=Duda%20sobre%20Fangames';
        enlace.target = '_blank';
        enlace.rel = 'noopener noreferrer';
    }
});