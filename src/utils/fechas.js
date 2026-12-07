const dos = (n) => String(n).padStart(2, '0');
export const periodo = (t) =>
  `${dos(t.inicio[1])}/${t.inicio[0]} – ${dos(t.fin[1])}/${t.fin[0]}`;
