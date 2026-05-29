import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListaEquiposComponent } from './components/lista-equipos/lista-equipos';
import { PrestamoFormComponent } from './components/prestamo-form/prestamo-form';
import { ResumenPrestamoComponent } from './components/resumen-prestamo/resumen-prestamo';
import { Equipo } from './models/equipo.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ListaEquiposComponent,
    PrestamoFormComponent,
    ResumenPrestamoComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  titulo = 'Gestión de préstamos';

  // Estado compartido
  equipoSeleccionado: Equipo | null = null;

  // Comunicación entre componentes
  onEquipoSeleccionado(equipo: Equipo): void {
    this.equipoSeleccionado = equipo;
  }
}
