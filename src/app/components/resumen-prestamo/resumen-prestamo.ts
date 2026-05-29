import { Component, OnInit } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { PrestamoService } from '../../services/prestamo';
import { Prestamo } from '../../models/equipo.model';

@Component({
  selector: 'app-resumen-prestamo',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './resumen-prestamo.html',
  styleUrl: './resumen-prestamo.css'
})
export class ResumenPrestamoComponent implements OnInit {

  // Observable desde el servicio vía asObservable()
  prestamo$!: Observable<Prestamo | null>;
  historial$!: Observable<Prestamo[]>;

  constructor(private prestamoService: PrestamoService) {}

  ngOnInit(): void {
    // Suscripción al flujo reactivo con AsyncPipe
    this.prestamo$ = this.prestamoService.prestamo$;
    this.historial$ = this.prestamoService.historial$;
  }
}
