import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookReservation } from '../../models/book-reservation.model';

@Component({
  selector: 'app-reservation-feedback',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reservation-feedback.component.html',
  styleUrls: ['./reservation-feedback.component.css'],
})
export class ReservationFeedbackComponent {
  @Input() show: boolean = false;
  @Input() type: 'success' | 'error' | 'confirm' = 'success';
  @Input() title: string = '';
  @Input() message: string = '';
  @Input() reservationDetails?: BookReservation;
  @Output() closed = new EventEmitter<void>();
  @Output() actionClicked = new EventEmitter<string>();

  /**
   * Emite um evento para fechar o modal de feedback de reserva.
   */
  close() {
    this.closed.emit();
  }

  /**
   * Emite um evento com a ação clicada no modal de feedback.
   */
  onActionClick(action: string) {
    this.actionClicked.emit(action);
  }

  /**
   * Formata uma string de data no formato dd/mm/aaaa.
   */
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-PT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }

  /**
   * Calcula a duração da reserva em dias.
   */
  calculateDuration(): number {
    if (!this.reservationDetails) return 0;
    const startDate = new Date(this.reservationDetails.startDate);
    const endDate = new Date(this.reservationDetails.endDate);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}
