const lienzo = document.querySelector<HTMLCanvasElement>('.red')!;
const zona = lienzo.parentElement!;
const ctx = lienzo.getContext('2d')!;
const quieto = matchMedia('(prefers-reduced-motion: reduce)');

const ENLACE = 90;
const ENLACE_RATON = 150;

type Nodo = { x: number; y: number; vx: number; vy: number };

let nodos: Nodo[] = [];
let ancho = 0;
let alto = 0;
let raton: { x: number; y: number } | null = null;
let visible = false;
let cuadro = 0;
let color = '';

function linea(a: { x: number; y: number }, b: { x: number; y: number }, alcance: number) {
  const d = Math.hypot(a.x - b.x, a.y - b.y);
  if (d >= alcance) return;
  ctx.globalAlpha = (1 - d / alcance) * 0.55;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
}

function dibujar() {
  ctx.clearRect(0, 0, ancho, alto);
  ctx.fillStyle = ctx.strokeStyle = color;
  nodos.forEach((n, i) => {
    for (let j = i + 1; j < nodos.length; j++) linea(n, nodos[j], ENLACE);
    if (raton) linea(n, raton, ENLACE_RATON);
    // Los nodos se desvanecen hacia el borde para que la red no termine en un recuadro.
    const borde = Math.hypot(n.x - ancho / 2, n.y - alto / 2) / (ancho / 2);
    ctx.globalAlpha = Math.max(0, Math.min(0.8, 1.6 - borde * 1.4));
    ctx.beginPath();
    ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
    ctx.fill();
  });
}

function avanzar() {
  for (const n of nodos) {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > ancho) n.vx *= -1;
    if (n.y < 0 || n.y > alto) n.vy *= -1;
    if (raton) {
      const dx = raton.x - n.x;
      const dy = raton.y - n.y;
      const d = Math.hypot(dx, dy);
      if (d < ENLACE_RATON && d > 40) {
        n.x += (dx / d) * 0.35;
        n.y += (dy / d) * 0.35;
      }
    }
  }
  dibujar();
  cuadro = requestAnimationFrame(avanzar);
}

function arrancar() {
  cancelAnimationFrame(cuadro);
  if (!ancho) return;
  color = getComputedStyle(lienzo).color;
  if (quieto.matches) dibujar();
  else if (visible) cuadro = requestAnimationFrame(avanzar);
}

new ResizeObserver(() => {
  ancho = lienzo.clientWidth;
  alto = lienzo.clientHeight;
  const escala = Math.min(devicePixelRatio, 2);
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  ctx.setTransform(escala, 0, 0, escala, 0, 0);
  nodos = Array.from({ length: Math.round((ancho * alto) / 3800) }, () => ({
    x: Math.random() * ancho,
    y: Math.random() * alto,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
  }));
  arrancar();
}).observe(lienzo);

new IntersectionObserver(([entrada]) => {
  visible = entrada.isIntersecting;
  if (visible) arrancar();
  else cancelAnimationFrame(cuadro);
}).observe(lienzo);

new MutationObserver(arrancar).observe(document.documentElement, { attributeFilter: ['data-theme'] });
quieto.addEventListener('change', arrancar);

zona.addEventListener('pointermove', (e) => {
  const caja = lienzo.getBoundingClientRect();
  raton = { x: e.clientX - caja.left, y: e.clientY - caja.top };
});
zona.addEventListener('pointerleave', () => { raton = null; });

export {};
