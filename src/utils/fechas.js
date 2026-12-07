const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sept', 'Oct', 'Nov', 'Dic'];
const fecha = ([anio, mes]) => `${MESES[mes - 1]} ${anio}`;
export const periodo = (t) => `${fecha(t.inicio)} – ${fecha(t.fin)}`;
