import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EquipoCardComponent } from '../equipo-card/equipo-card';
import { Equipo } from '../../models/equipo.model';

@Component({
  selector: 'app-lista-equipos',
  standalone: true,
  imports: [CommonModule, EquipoCardComponent],
  templateUrl: './lista-equipos.html',
  styleUrl: './lista-equipos.css'
})
export class ListaEquiposComponent {

  @Output() equipoSeleccionado = new EventEmitter<Equipo>();

  equipoActivo: Equipo | null = null;

  equipos: Equipo[] = [
    { id: 1, nombre: 'MacBook Pro M3', tipo: 'Laptop', disponible: true,  marca: 'Apple', imagen: '💻' },
    { id: 2, nombre: 'iPad Pro 12.9"', tipo: 'Tablet', disponible: true,  marca: 'Apple', imagen: '📱' },
    { id: 3, nombre: 'Cámara Sony A7R V', tipo: 'Cámara', disponible: false, marca: 'Sony', imagen: '📷' },
  ];

  get totalDisponibles(): number {
    return this.equipos.filter(e => e.disponible).length;
  }

  onSolicitar(equipo: Equipo): void {
    this.equipoActivo = equipo;
    this.equipoSeleccionado.emit(equipo);
  }

  marcarNoDisponible(equipoId: number): void {
    const eq = this.equipos.find(e => e.id === equipoId);
    if (eq) eq.disponible = false;
  }
}
