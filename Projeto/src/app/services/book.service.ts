import { Injectable } from '@angular/core';
import { Book } from '../models/book.model';
import { ModerationService } from './moderation.service';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private apiUrl = 'http://localhost:3001';
  private moderationService: ModerationService = new ModerationService();

  /**
   * Obtém todos os livros da API.
   */
  async getAllBooks(): Promise<Book[]> {
    const response = await fetch(`${this.apiUrl}/books`);
    return response.json();
  }

  /**
   * Obtém um livro específico pelo seu ID.
   */
  async getBookById(id: string): Promise<Book> {
    const response = await fetch(`${this.apiUrl}/books/${id}`);
    return response.json();
  }

  /**
   * Calcula a classificação média de um livro com base nas suas avaliações.
   */
  async getBookAverageRating(bookId: string): Promise<number> {
    const reviews = await this.moderationService.getBookReviews(bookId);
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  }

  /**
   * Adiciona um novo livro à API.
   */
  async addBook(book: Book): Promise<Book> {
    const response = await fetch(`${this.apiUrl}/books`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    });
    return response.json();
  }

  /**
   * Procura livros pelo título, filtrando os resultados localmente.
   */
  async searchBooksByTitle(title: string): Promise<Book[]> {
    const response = await fetch(`${this.apiUrl}/books`);
    const books = await response.json();

    return books.filter((book: Book) =>
      book.title.toLowerCase().includes(title.toLowerCase())
    );
  }
}
