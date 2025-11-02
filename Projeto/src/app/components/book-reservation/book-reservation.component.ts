import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-reservation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-reservation.component.html',
  styleUrls: ['./book-reservation.component.css'],
})
export class BookReservationComponent {
  @Input() bookTitle: string = '';
  @Output() dateSelected = new EventEmitter<{
    startDate: string;
    endDate: string;
  }>();
  @Output() cancelled = new EventEmitter<void>();

  selectedStartDate: string = '';
  selectedEndDate: string = '';
  minDate: string;
  minEndDate: string = '';
  maxEndDate: string = '';

  constructor() {
    // Definir data mínima como hoje
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  /**
   * Atualiza as datas mínimas e máximas de fim com base na data de início selecionada.
   */
  onStartDateChange() {
    if (this.selectedStartDate) {
      // Definir data mínima de fim como dia seguinte ao início
      const startDate = new Date(this.selectedStartDate);
      const minEndDate = new Date(startDate);
      minEndDate.setDate(startDate.getDate() + 1);
      this.minEndDate = minEndDate.toISOString().split('T')[0];

      // Definir data máxima de fim como 14 dias após início
      const maxEndDate = new Date(startDate);
      maxEndDate.setDate(startDate.getDate() + 14);
      this.maxEndDate = maxEndDate.toISOString().split('T')[0];

      // Limpar data de fim se já selecionada e inválida
      if (this.selectedEndDate) {
        const endDate = new Date(this.selectedEndDate);
        if (endDate <= startDate || endDate > maxEndDate) {
          this.selectedEndDate = '';
        }
      }
    } else {
      this.minEndDate = '';
      this.maxEndDate = '';
      this.selectedEndDate = '';
    }
  }

  /**
   * Confirma a reserva emitindo as datas selecionadas.
   */
  confirmReservation() {
    if (
      this.selectedStartDate &&
      this.selectedEndDate &&
      this.isValidReservation()
    ) {
      this.dateSelected.emit({
        startDate: this.selectedStartDate,
        endDate: this.selectedEndDate,
      });
    }
  }

  /**
   * Cancela a reserva emitindo um evento de cancelamento.
   */
  cancel() {
    this.cancelled.emit();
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
    if (!this.selectedStartDate || !this.selectedEndDate) return 0;
    const startDate = new Date(this.selectedStartDate);
    const endDate = new Date(this.selectedEndDate);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  /**
   * Verifica se a reserva é válida com base na duração.
   */
  isValidReservation(): boolean {
    if (!this.selectedStartDate || !this.selectedEndDate) return false;
    const duration = this.calculateDuration();
    return duration >= 1 && duration <= 14;
  }
}
