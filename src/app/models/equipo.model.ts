export interface Equipo {
  id: number;
  nombre: string;
  tipo: string;
  disponible: boolean;
  marca: string;
  imagen: string;
}

export interface Prestamo {
  equipo: Equipo;
  nombreEstudiante: string;
  carrera: string;
  fecha: string;
  hora: string;
  observaciones: string;
}
