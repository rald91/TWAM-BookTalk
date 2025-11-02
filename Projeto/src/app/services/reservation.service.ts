import { Injectable } from '@angular/core';
import { BookReservation } from '../models/book-reservation.model';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  private apiUrl = 'http://localhost:3001';

  /**
   * Cria uma nova reserva de livro.
   */
  async createReservation(
    reservation: Omit<BookReservation, 'id'>
  ): Promise<BookReservation> {
    const response = await fetch(`${this.apiUrl}/reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reservation),
    });
    return response.json();
  }

  /**
   * Obtém todas as reservas ativas.
   */
  async getActiveReservations(): Promise<BookReservation[]> {
    const response = await fetch(`${this.apiUrl}/reservations?status=active`);
    return response.json();
  }

  /**
   * Obtém reservas ativas para um utilizador específico.
   */
  async getUserReservations(userId: string): Promise<BookReservation[]> {
    const response = await fetch(
      `${this.apiUrl}/reservations?userId=${userId}&status=active`
    );
    return response.json();
  }

  /**
   * Obtém reservas ativas para um livro específico.
   */
  async getBookReservations(bookId: string): Promise<BookReservation[]> {
    const response = await fetch(
      `${this.apiUrl}/reservations?bookId=${bookId}&status=active`
    );
    return response.json();
  }

  /**
   * Cancela uma reserva atualizando o seu estado.
   */
  async cancelReservation(reservationId: string): Promise<BookReservation> {
    const response = await fetch(
      `${this.apiUrl}/reservations/${reservationId}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'cancelled' }),
      }
    );
    return response.json();
  }

  /**
   * Verifica se um livro está disponível para um intervalo de datas.
   */
  async isBookAvailable(
    bookId: string,
    startDate: string,
    endDate: string
  ): Promise<boolean> {
    const reservations = await this.getBookReservations(bookId);
    const isAvailable = !reservations.some((reservation) => {
      const reservationStart = new Date(reservation.startDate);
      const reservationEnd = new Date(reservation.endDate);
      const requestStart = new Date(startDate);
      const requestEnd = new Date(endDate);

      return requestStart <= reservationEnd && requestEnd >= reservationStart;
    });
    return isAvailable;
  }

  /**
   * Obtém reservas para a semana atual.
   */
  async getWeekReservations(): Promise<BookReservation[]> {
    const today = new Date();
    const currentDay = today.getDay(); // 0 = domingo, 6 = sábado

    // Calcular sábado passado (ou hoje, se for sábado)
    const lastSaturday = new Date(today);
    const daysSinceSaturday = (currentDay + 1) % 7; // sábado=6 → 0, domingo=0 → 1, etc.
    lastSaturday.setDate(today.getDate() - daysSinceSaturday);

    // Calcular próxima sexta-feira
    const nextFriday = new Date(today);
    const daysToFriday = (5 - currentDay + 7) % 7; // sexta=5
    nextFriday.setDate(today.getDate() + daysToFriday);

    const response = await fetch(`${this.apiUrl}/reservations?status=active`);

    const allReservations = await response.json();

    // Filtrar no frontend as reservas dentro do intervalo
    const weekReservations = allReservations.filter((r: BookReservation) => {
      const startDate = new Date(r.startDate);
      return startDate >= lastSaturday && startDate <= nextFriday;
    });

    return weekReservations;
  }
}
