// Nombre, logo y enlaces de prueba: este es el único lugar donde se cambian.
// Después de editar, ejecuta `npm run marca` para actualizar el icono, el manifiesto e index.html.
export const NOMBRE = 'Amuley';

// "Paso y apoyo": los puntos son los pasos, la barra es quien acompaña y el puente los une.
const simbolo = (barra, punto) => `<path d="M50 20 79 81" ${barra} stroke-width="20" stroke-linecap="round" fill="none"/><path d="M35 53H66" ${barra} stroke-width="11" fill="none"/><circle cx="19" cy="80" r="11.5" ${punto}/><circle cx="33" cy="53" r="11.5" ${punto}/>`;
export const LOGO = `<svg class="logo" viewBox="0 0 100 100" aria-hidden="true">${simbolo('class="l-barra"', 'class="l-punto"')}</svg>`;
export const ICONO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#b3124a"/><g transform="translate(14 14) scale(.72)">${simbolo('stroke="#fff"', 'fill="#ffc93c"')}</g></svg>`;
// Versión sin puente para 16 a 32 px. Los PNG de public/iconos son de este mismo logo y se reemplazan a mano.
export const FAVICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="3" fill="#b3124a"/><path d="M8.6 3.3 12.7 12.5" stroke="#fff" stroke-width="3.4" stroke-linecap="round" fill="none"/><circle cx="3.5" cy="12.3" r="2" fill="#ffc93c"/><circle cx="6" cy="8" r="2" fill="#ffc93c"/></svg>';

export const PRUEBAS = {
  demo: 'https://isabeau-valverde-cordovez.github.io/amuley-demo/',
  mesa: 'https://isabeau-valverde-cordovez.github.io/amuley-prueba/'
};
