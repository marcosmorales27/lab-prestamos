import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Prestamo } from '../models/equipo.model';

@Injectable({ providedIn: 'root' })
export class PrestamoService {

  private prestamoSubject = new BehaviorSubject<Prestamo | null>(null);
  private historialSubject = new BehaviorSubject<Prestamo[]>([]);

  // asObservable() — expone el flujo reactivo al componente resumen
  prestamo$: Observable<Prestamo | null> = this.prestamoSubject.asObservable();
  historial$: Observable<Prestamo[]>     = this.historialSubject.asObservable();

  registrarPrestamo(prestamo: Prestamo): void {
    // next() — emite el nuevo valor a todos los suscriptores
    this.prestamoSubject.next(prestamo);
    const historialActual = this.historialSubject.getValue();
    this.historialSubject.next([prestamo, ...historialActual]);
  }

  limpiarPrestamo(): void {
    this.prestamoSubject.next(null);
  }
}
