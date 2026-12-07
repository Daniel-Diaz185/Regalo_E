// Navegación entre pestañas y actualización del altímetro.
const tabs = document.querySelectorAll('#mainTabs [data-tab]');
const sections = document.querySelectorAll('.tab-content-section');
const altitudEl = document.getElementById('altitud');
const altimetroFill = document.getElementById('altimetroFill');
const altimetroBar = document.querySelector('.altimetro-bar');
const nombreBase = document.getElementById('nombreBase');
const cartaModal = document.getElementById('cartaModal');
const brumaTransicion = document.getElementById('brumaTransicion');
let temporizadorBruma;

const altitudes = {
    inicio: { metros: 0, nombre: 'Base Camp', progreso: 0 },
    galeria: { metros: 200, nombre: 'Campamento Base', progreso: 33 },
    memes: { metros: 300, nombre: 'Zona de Descanso', progreso: 66 },
    cima: { metros: 400, nombre: '¡LA CIMA!', progreso: 100 }
};

function cambiarTab(nombreTab) {
    const altitud = altitudes[nombreTab];
    const seccionActiva = document.getElementById(nombreTab);
    const tabActivo = document.querySelector(`#mainTabs [data-tab="${nombreTab}"]`);

    if (!altitud || !seccionActiva || !tabActivo) {
        return;
    }

    animarBruma();

    tabs.forEach((tab) => {
        const estaActiva = tab === tabActivo;
        tab.classList.toggle('active', estaActiva);
        tab.setAttribute('aria-selected', String(estaActiva));
        tab.tabIndex = estaActiva ? 0 : -1;
    });

    sections.forEach((seccion) => {
        const estaActiva = seccion === seccionActiva;
        seccion.classList.toggle('active', estaActiva);
        seccion.hidden = !estaActiva;
    });

    altitudEl.textContent = String(altitud.metros);
    nombreBase.textContent = altitud.nombre;
    altimetroFill.style.width = `${altitud.progreso}%`;
    altimetroBar.setAttribute('aria-valuenow', String(altitud.metros));

    if (nombreTab === 'cima') {
        lanzarConfeti();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// La bruma usa solo opacidad y se limpia al terminar la transición.
function animarBruma() {
    window.clearTimeout(temporizadorBruma);
    brumaTransicion.classList.remove('visible');
    window.requestAnimationFrame(() => brumaTransicion.classList.add('visible'));
    temporizadorBruma = window.setTimeout(() => {
        brumaTransicion.classList.remove('visible');
    }, 700);
}

tabs.forEach((tab) => {
    tab.addEventListener('click', () => cambiarTab(tab.dataset.tab));
});

document.querySelectorAll('[data-tab]:not(#mainTabs [data-tab])').forEach((control) => {
    control.addEventListener('click', () => cambiarTab(control.dataset.tab));
});

// Las flechas permiten navegar entre pestañas con el teclado.
document.getElementById('mainTabs').addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        return;
    }

    event.preventDefault();
    const tabsArray = Array.from(tabs);
    const indiceActual = tabsArray.indexOf(document.activeElement);
    const indices = {
        ArrowLeft: (indiceActual - 1 + tabsArray.length) % tabsArray.length,
        ArrowRight: (indiceActual + 1) % tabsArray.length,
        Home: 0,
        End: tabsArray.length - 1
    };
    const siguienteTab = tabsArray[indices[event.key]];
    cambiarTab(siguienteTab.dataset.tab);
    siguienteTab.focus();
});

// Nieve generada para la portada.
function crearNieve() {
    const nieveContainer = document.getElementById('nieve');

    for (let i = 0; i < 50; i += 1) {
        const copo = document.createElement('span');
        const tamano = Math.random() * 4 + 2;
        copo.className = 'copo';
        copo.style.left = `${Math.random() * 100}%`;
        copo.style.width = `${tamano}px`;
        copo.style.height = `${tamano}px`;
        copo.style.animationDuration = `${Math.random() * 5 + 5}s`;
        copo.style.animationDelay = `${Math.random() * 5}s`;
        nieveContainer.appendChild(copo);
    }

    // Partículas amplias y translúcidas que simulan bancos de niebla.
    for (let i = 0; i < 7; i += 1) {
        const niebla = document.createElement('span');
        niebla.className = 'niebla-particula';
        niebla.style.setProperty('--niebla-top', `${20 + Math.random() * 65}%`);
        niebla.style.setProperty('--niebla-ancho', `${35 + Math.random() * 35}vw`);
        niebla.style.setProperty('--niebla-alto', `${70 + Math.random() * 70}px`);
        niebla.style.setProperty('--niebla-opacidad', `${0.16 + Math.random() * 0.2}`);
        niebla.style.setProperty('--niebla-duracion', `${28 + Math.random() * 24}s`);
        niebla.style.setProperty('--niebla-retraso', `${-Math.random() * 35}s`);
        nieveContainer.appendChild(niebla);
    }
}

// Confeti al alcanzar la cima y al abrir la carta.
function lanzarConfeti() {
    const colores = ['#d4af37', '#e8eef4', '#6b8cae'];

    for (let i = 0; i < 100; i += 1) {
        const confeti = document.createElement('span');
        const duracion = Math.random() * 3 + 2;
        confeti.className = 'confeti';
        confeti.style.left = `${Math.random() * 100}%`;
        confeti.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
        confeti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confeti.style.animationDuration = `${duracion}s`;
        document.body.appendChild(confeti);
        window.setTimeout(() => confeti.remove(), duracion * 1000);
    }
}

cartaModal.addEventListener('show.bs.modal', lanzarConfeti);
crearNieve();
