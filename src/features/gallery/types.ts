export interface Corte {
  id: string;
  nombre: string;
  imagen: string;
  descripcion?: string;
}

// Imágenes reales de cortes de barbería
export const CORTES: Corte[] = [
  { 
    id: '1', 
    nombre: 'High Fade Side Part', 
    imagen: '/images/cortes/High-Fade-Side-Part_600x600.webp', 
    descripcion: 'Clásico con degradado alto y parting lateral' 
  },
  { 
    id: '2', 
    nombre: 'High Fade Fringe', 
    imagen: '/images/cortes/High-Fade-Fringe_600x600.webp', 
    descripcion: 'Degradado alto con flequillo moderno' 
  },
  { 
    id: '3', 
    nombre: 'High Fade Long on Top', 
    imagen: '/images/cortes/High-Fade-Long-on-Top_600x600.webp', 
    descripcion: 'Degradado alto con volumen arriba' 
  },
  { 
    id: '4', 
    nombre: 'High Fade with Beard', 
    imagen: '/images/cortes/High-Fade-with-Beard_600x600.webp', 
    descripcion: 'Degradado alto con barba' 
  },
  { 
    id: '5', 
    nombre: 'High Fade with Braids', 
    imagen: '/images/cortes/High-Fade-with-Braids_600x600.webp', 
    descripcion: 'Degradado alto con trenzas' 
  },
  { 
    id: '6', 
    nombre: 'High Fade Short Hair', 
    imagen: '/images/cortes/High-Fade-Short-Hair_600x600.webp', 
    descripcion: 'Degradado alto corto' 
  },
  { 
    id: '7', 
    nombre: 'High Fade Mullet', 
    imagen: '/images/cortes/High-Fade-Mullet_600x600.webp', 
    descripcion: 'Degradado alto estilo mullet' 
  },
  { 
    id: '8', 
    nombre: 'High Fade Comb Over', 
    imagen: '/images/cortes/High-Fade-Comb-Over_600x600.webp', 
    descripcion: 'Degradado alto peinado hacia un lado' 
  },
  { 
    id: '9', 
    nombre: 'High Fade Black Men', 
    imagen: '/images/cortes/High-Fade-Black-Men_600x600.webp', 
    descripcion: 'Degradado alto para hombres negros' 
  },
  { 
    id: '10', 
    nombre: 'High Fade Buzz Cut', 
    imagen: '/images/cortes/High-Fade-Buzz-Cut_600x600.webp', 
    descripcion: 'Degradado alto rapado máquina' 
  },
  { 
    id: '11', 
    nombre: 'High Skin Fade', 
    imagen: '/images/cortes/High-Skin-Fade_600x600.webp', 
    descripcion: 'Degradado alto al piel' 
  },
  { 
    id: '12', 
    nombre: 'High Fade Hard Part', 
    imagen: '/images/cortes/high-fade-with-hard-part-haircut-men.webp', 
    descripcion: 'Degradado alto con hard part' 
  },
  { 
    id: '13', 
    nombre: 'High Fade Textured Crop', 
    imagen: '/images/cortes/high-fade-textured-crop-haircut-men.webp', 
    descripcion: 'Degradado alto con texto texturizado' 
  },
  { 
    id: '14', 
    nombre: 'High Fade Quiff', 
    imagen: '/images/cortes/high-fade-quiff-haircut-men.webp', 
    descripcion: 'Degradado alto estilo quiff' 
  },
  { 
    id: '15', 
    nombre: 'High Fade French Crop', 
    imagen: '/images/cortes/high-fade-french-crop-haircut-men.webp', 
    descripcion: 'Degradado alto estilo francés' 
  },
  { 
    id: '16', 
    nombre: 'Temple Fade', 
    imagen: '/images/cortes/Temple-Fade_600x600.webp', 
    descripcion: 'Degradado en las templos' 
  },
  { 
    id: '17', 
    nombre: 'High Fade Haircut', 
    imagen: '/images/cortes/High-Fade-Haircut_600x600.webp', 
    descripcion: 'Corte degradado alto' 
  },
  { 
    id: '18', 
    nombre: 'High Taper Fade', 
    imagen: '/images/cortes/High-Taper-Fade_600x600.webp', 
    descripcion: 'Taper degradado alto' 
  },
  { 
    id: '19', 
    nombre: 'High Taper Fade Curly', 
    imagen: '/images/cortes/High Taper Fade for Curly Hair.jpg', 
    descripcion: 'Taper degradado para cabello rizado' 
  },
  { 
    id: '20', 
    nombre: 'Mid Taper Fade', 
    imagen: '/images/cortes/Mid taper fade haircut.jpg', 
    descripcion: 'Degradado medio' 
  },
  { 
    id: '21', 
    nombre: 'High Fade Haircut', 
    imagen: '/images/cortes/higth fade hairtcut.jpg', 
    descripcion: 'Corte degradado alto' 
  },
  { 
    id: '22', 
    nombre: 'High Taper Mullet', 
    imagen: '/images/cortes/High Taper Mullet for Straight Hair Texture.jpg', 
    descripcion: 'Taper degradado mullet' 
  },
];