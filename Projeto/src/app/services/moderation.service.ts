import { Injectable } from '@angular/core';
import { BookReview } from '../models/book-review.model';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root',
})
export class ModerationService {
  private apiUrl = 'http://localhost:3001';

  /**
   * Obtém avaliações aprovadas para um livro específico.
   */
  async getBookReviews(bookId: string): Promise<BookReview[]> {
    const response = await fetch(
      `${this.apiUrl}/reviews?bookId=${bookId}&status=approved`
    );
    return response.json();
  }

  /**
   * Obtém todas as avaliações submetidas por um utilizador específico.
   */
  async getUserReviews(userId: string): Promise<BookReview[]> {
    const response = await fetch(`${this.apiUrl}/reviews?userId=${userId}`);
    return response.json();
  }

  /**
   * Obtém avaliações que estão pendentes de moderação.
   */
  async getPendingReviews(): Promise<BookReview[]> {
    const response = await fetch(`${this.apiUrl}/reviews?status=pending`);
    return response.json();
  }

  /**
   * Aprova uma avaliação atualizando o seu estado.
   */
  async approveReview(reviewId: string): Promise<BookReview> {
    const response = await fetch(`${this.apiUrl}/reviews/${reviewId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'approved' }),
    });
    return response.json();
  }

  /**
   * Rejeita uma avaliação, opcionalmente fornecendo um motivo.
   */
  async rejectReview(reviewId: string, reason?: string): Promise<BookReview> {
    const updateData: any = { status: 'rejected' };
    if (reason) {
      updateData.rejectionReason = reason;
    }
    const response = await fetch(`${this.apiUrl}/reviews/${reviewId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateData),
    });
    return response.json();
  }

  /**
   * Cria uma nova avaliação na API.
   */
  async createReview(review: BookReview): Promise<BookReview> {
    const response = await fetch(`${this.apiUrl}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(review),
    });
    return response.json();
  }
}
