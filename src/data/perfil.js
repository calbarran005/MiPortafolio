export const perfil = {
  nombre: 'Carlos Albarrán',
  nombreCompleto: 'Carlos Fernando Albarrán Jara',
  iniciales: 'CA',
  disponible: true,
  email: 'calbarran005@gmail.com',
  linkedin: 'https://www.linkedin.com/in/carlos-albarr%C3%A1n-a60a3638a/',
  github: 'https://github.com/calbarran005',
  cv: '/cv/Carlos-Albarran-CV.pdf',
};

export const whatsapp = (mensaje) => `https://wa.me/51928518990?text=${encodeURIComponent(mensaje)}`;

export const formacion = [
  {
    centro: 'Universidad Nacional de Trujillo',
    detalle: { es: 'Ingeniería de Sistemas, egresado', en: 'Systems Engineering, graduate' },
    inicio: [2022, 5],
    fin: [2026, 12],
  },
  {
    centro: 'CIDUNT',
    detalle: {
      es: 'Centro de Idiomas de la Universidad Nacional de Trujillo',
      en: 'Language Center at Universidad Nacional de Trujillo',
    },
    inicio: [2021, 2],
    fin: [2024, 8],
  },
];
