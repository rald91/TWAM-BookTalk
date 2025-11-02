import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { ReservationService } from '../../services/reservation.service';
import { BookReservation } from '../../models/book-reservation.model';

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FooterComponent,
    NavbarComponent,
    SidebarComponent,
  ],
  templateUrl: './reservations.component.html',
  styleUrls: ['./reservations.component.css'],
})
export class ReservationsComponent implements OnInit {
  activeReservations: BookReservation[] = [];

  constructor(private reservationService: ReservationService) {}

  /**
   * Inicializa o componente e carrega as reservas ativas.
   */
  async ngOnInit(): Promise<void> {
    await this.loadActiveReservations();
  }

  /**
   * Carrega as reservas ativas com base no papel do utilizador.
   */
  private async loadActiveReservations(): Promise<void> {
    const userRole = localStorage.getItem('userRole');
    const userId = localStorage.getItem('userId');
    let reservations: BookReservation[] = [];

    if (userRole === 'Bibliotecário') {
      reservations = await this.reservationService.getActiveReservations();
    } else if (userRole === 'Estudante' && userId) {
      reservations = await this.reservationService.getUserReservations(userId);
    }

    this.activeReservations = reservations;
  }
}
