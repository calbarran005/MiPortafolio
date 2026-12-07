const raiz = document.documentElement;

document.querySelector('.tema')?.addEventListener('click', () => {
  const tema = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
  const aplicar = () => {
    raiz.dataset.theme = tema;
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content =
      tema === 'dark' ? '#0f1420' : '#fafbfc';
  };
  try { localStorage.setItem('tema', tema); } catch {}
  // Fundido entre temas; sin soporte o con movimiento reducido, el cambio es directo.
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) aplicar();
  else document.startViewTransition(aplicar);
});

export {};
