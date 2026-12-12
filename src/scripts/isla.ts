const barra = document.querySelector<HTMLElement>('.barra')!;
const isla = barra.querySelector<HTMLElement>('.isla')!;
const actual = barra.querySelector<HTMLButtonElement>('.actual')!;
const etiqueta = actual.querySelector<HTMLElement>('.actual-texto')!;
const textoMenu = etiqueta.textContent!;
const textoInicio = etiqueta.dataset.inicio!;
const enlaceIdioma = barra.querySelector<HTMLAnchorElement>('.idioma')!;
const destinoIdioma = new URL(enlaceIdioma.href);
const avance = actual.querySelector<SVGCircleElement>('.avance')!;
const menu = barra.querySelector<HTMLElement>('nav')!;
const enlaces = [...barra.querySelectorAll<HTMLAnchorElement>('nav a')];
const secciones = [...document.querySelectorAll<HTMLElement>('main > section')];
const nombres: Record<string, string> = Object.fromEntries(enlaces.map((a) => [a.hash.slice(1), a.textContent!]));
const conPuntero = matchMedia('(hover: hover) and (pointer: fine)');
const conRaton = () => conPuntero.matches && matchMedia('(min-width: 64.01rem)').matches;

let abierta = false;
let espera = 0;
let abiertaPorRaton = 0;
let pendiente = false;
let ultimoY = scrollY;

function pintar() {
  const arriba = scrollY < 60;
  barra.dataset.estado = abierta ? 'abierta' : arriba ? 'arriba' : 'isla';
  actual.setAttribute('aria-expanded', String(abierta));

  const total = document.documentElement.scrollHeight - innerHeight;
  const parte = total > 0 ? Math.min(1, scrollY / total) : 0;
  avance.style.strokeDashoffset = String(1 - parte);
  barra.toggleAttribute('data-completo', parte > 0.995);

  let id = secciones[0].id;
  for (const s of secciones) if (s.getBoundingClientRect().top <= innerHeight * 0.4) id = s.id;
  if (parte > 0.995) id = secciones[secciones.length - 1].id;
  etiqueta.textContent = arriba ? textoMenu : (nombres[id] ?? textoInicio);
  enlaces.forEach((a) =>
    a.hash === `#${id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
  );
  marcar(enlaces.find((a) => a.hash === `#${id}`));
}

// Mueve el resaltado del menú hasta el enlace activo; CSS anima el recorrido.
function marcar(a?: HTMLAnchorElement) {
  menu.style.setProperty('--marca-ver', a?.offsetWidth ? '1' : '0');
  if (!a?.offsetWidth) return;
  menu.style.setProperty('--marca-x', `${a.offsetLeft}px`);
  menu.style.setProperty('--marca-y', `${a.offsetTop}px`);
  menu.style.setProperty('--marca-ancho', `${a.offsetWidth}px`);
  menu.style.setProperty('--marca-alto', `${a.offsetHeight}px`);
}

function abrir(si: boolean) {
  clearTimeout(espera);
  abierta = si;
  ultimoY = scrollY;
  pintar();
}

addEventListener('scroll', () => {
  if (abierta && Math.abs(scrollY - ultimoY) > 40 && !barra.matches(':hover')) abierta = false;
  if (!abierta) ultimoY = scrollY;
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(() => { pendiente = false; pintar(); });
}, { passive: true });

isla.addEventListener('mouseenter', () => {
  clearTimeout(espera);
  if (conRaton() && scrollY >= 60 && !abierta) {
    abiertaPorRaton = performance.now();
    abrir(true);
  }
});
isla.addEventListener('mouseleave', () => {
  if (conRaton() && abierta) espera = window.setTimeout(() => abrir(false), 100);
});
actual.addEventListener('click', () => {
  const recien = abierta && performance.now() - abiertaPorRaton < 400;
  abiertaPorRaton = 0;
  abrir(recien ? true : !abierta);
});
enlaces.forEach((a) => a.addEventListener('click', () => abrir(false)));
barra.addEventListener('focusout', (e) => {
  if (abierta && e.relatedTarget && !barra.contains(e.relatedTarget as Node)) abrir(false);
});
document.addEventListener('pointerdown', (e) => {
  if (abierta && !isla.contains(e.target as Node)) abrir(false);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && abierta) {
    abrir(false);
    actual.focus();
  }
});

new ResizeObserver(pintar).observe(menu);
pintar();

function conservarAncla() {
  destinoIdioma.hash = location.hash;
  enlaceIdioma.href = destinoIdioma.href;
}

addEventListener('hashchange', conservarAncla);
conservarAncla();

export {};
