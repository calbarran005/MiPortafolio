const archivos = import.meta.glob<string>('../icons/*.svg', { eager: true, query: '?url', import: 'default' });

export const icono = (nombre: string) => archivos[`../icons/${nombre}.svg`];
