const raiz = document.documentElement;

document.querySelector('.tema')?.addEventListener('click', () => {
  const tema = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
  raiz.dataset.theme = tema;
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content =
    tema === 'dark' ? '#0f1420' : '#fafbfc';
  try { localStorage.setItem('tema', tema); } catch {}
});

export {};
