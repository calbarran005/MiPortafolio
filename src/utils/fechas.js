const meses = {
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sept', 'Oct', 'Nov', 'Dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

const fecha = ([anio, mes], idioma) => `${meses[idioma][mes - 1]} ${anio}`;
export const periodo = ({ inicio, fin }, idioma) => `${fecha(inicio, idioma)} – ${fecha(fin, idioma)}`;
