export interface Booking {
  id: string;
  nombreCliente: string;
  telefono: string;
  fecha: string;
  hora: string;
  servicioId: string;
  estado: 'pendiente' | 'confirmado' | 'cancelado';
}

export interface Servicio {
  id: string;
  nombre: string;
  duracion: number;
  precio: number;
  imagen?: string;
}

export const SERVICIOS: Servicio[] = [
  { id: '1', nombre: 'Corte Classic', duracion: 30, precio: 2500 },
  { id: '2', nombre: 'Corte Degradado', duracion: 45, precio: 3500 },
  { id: '3', nombre: 'Barba', duracion: 20, precio: 1500 },
  { id: '4', nombre: 'Corte + Barba', duracion: 60, precio: 4000 },
  { id: '5', nombre: 'Arreglo de Ceja', duracion: 10, precio: 1000 },
];