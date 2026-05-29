import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Equipo } from '../../models/equipo.model';

@Component({
  selector: 'app-equipo-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './equipo-card.html',
  styleUrl: './equipo-card.css'
})
export class EquipoCardComponent {

  // @Input recibe el objeto equipo desde lista-equipos
  @Input() equipo!: Equipo;
  @Input() seleccionado: boolean = false;

  // @Output y EventEmitter emite el equipo al padre
  @Output() solicitar = new EventEmitter<Equipo>();

  onSolicitar(): void {
    if (this.equipo.disponible) {
      this.solicitar.emit(this.equipo);
    }
  }
}
