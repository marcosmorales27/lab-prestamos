import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PrestamoService } from '../../services/prestamo';
import { Equipo, Prestamo } from '../../models/equipo.model';

@Component({
  selector: 'app-prestamo-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prestamo-form.html',
  styleUrl: './prestamo-form.css'
})
export class PrestamoFormComponent implements OnChanges {

  // @Input 
  @Input() equipo: Equipo | null = null;

  // two way binding con [(ngModel)]
  nombreEstudiante: string = '';
  carrera: string = '';
  fecha: string = '';
  hora: string = '';
  observaciones: string = '';

  registroExitoso: boolean = false;

  carreras: string[] = [
    'Ingeniería en sistemas',
    'Ingeniería en software',
    'Electrónica',
    'Redes y comunicaciones',
  ];

  constructor(private prestamoService: PrestamoService) {}

  ngOnChanges(changes: SimpleChanges): void {
    // Cuando cambia el equipo seleccionado, se resetea el registro exitoso
    if (changes['equipo']) {
      this.registroExitoso = false;
    }
  }

  // Validaciones 
  get nombreValido(): boolean { return this.nombreEstudiante.trim().length >= 3; }
  get carreraValida(): boolean { return this.carrera.trim() !== ''; }
  get fechaValida(): boolean   { return this.fecha.trim() !== ''; }
  get horaValida(): boolean    { return this.hora.trim() !== ''; }

  get formularioValido(): boolean {
    return this.nombreValido && this.carreraValida && this.fechaValida && this.horaValida && this.equipo !== null;
  }

  // Event Binding 
  onRegistrar(): void {
    if (!this.formularioValido || !this.equipo) return;

    const prestamo: Prestamo = {
      equipo: this.equipo,
      nombreEstudiante: this.nombreEstudiante,
      carrera: this.carrera,
      fecha: this.fecha,
      hora: this.hora,
      observaciones: this.observaciones,
    };

    // BehaviorSubject.next() 
    this.prestamoService.registrarPrestamo(prestamo);
    this.registroExitoso = true;
  }

  // Botón
  limpiarFormulario(): void {
    this.nombreEstudiante = '';
    this.carrera = '';
    this.fecha = '';
    this.hora = '';
    this.observaciones = '';
    this.registroExitoso = false;
    this.prestamoService.limpiarPrestamo();
  }
}
