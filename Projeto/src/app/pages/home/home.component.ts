import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { BookGridComponent } from '../../components/book-grid/book-grid.component';
import {
  PendingReviewsGridComponent,
  ReviewWithBook,
} from '../../components/reviews-pending-grid/reviews-pending-grid.component';
import { ReservationsGridComponent } from '../../components/reservations-grid/reservations-grid.component';
import { BookService } from '../../services/book.service';
import { ModerationService } from '../../services/moderation.service';
import { ReservationService } from '../../services/reservation.service';
import { Book } from '../../models/book.model';
import { BookReservation } from '../../models/book-reservation.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FooterComponent,
    NavbarComponent,
    SidebarComponent,
    BookGridComponent,
    PendingReviewsGridComponent,
    ReservationsGridComponent,
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  userRole: string = '';
  recommendedBooks: Book[] = [];
  newBooks: Book[] = [];

  // Para bibliotecário
  getWeekReservations: BookReservation[] = [];
  pendingReviewsWithBooks: ReviewWithBook[] = [];
  weekReservationsCount: number = 0;
  pendingReviewsCount: number = 0;

  constructor(
    private router: Router,
    private bookService: BookService,
    private moderationService: ModerationService,
    private reservationService: ReservationService
  ) {
    // Verificar se o utilizador está logado
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    this.userRole = localStorage.getItem('userRole') || '';
  }

  /**
   * Inicializa o componente e carrega os dados com base no papel do utilizador.
   */
  async ngOnInit(): Promise<void> {
    if (this.userRole === 'Bibliotecário') {
      await this.loadLibrarianData();
    } else {
      await this.loadBooks();
    }
  }

  /**
   * Carrega os livros recomendados e novos para utilizadores não bibliotecários.
   */
  private async loadBooks(): Promise<void> {
    const allBooks = await this.bookService.getAllBooks();
    this.recommendedBooks = allBooks.slice(0, 4);
    this.newBooks = allBooks.slice(4, 8);
  }

  /**
   * Carrega os dados de reservas e avaliações pendentes para bibliotecários.
   */
  private async loadLibrarianData(): Promise<void> {
    this.getWeekReservations =
      await this.reservationService.getWeekReservations();
    this.weekReservationsCount = this.getWeekReservations.length;

    const reviews = await this.moderationService.getPendingReviews();
    this.pendingReviewsWithBooks = [];

    for (const review of reviews) {
      const book = await this.bookService.getBookById(review.bookId);
      this.pendingReviewsWithBooks.push({ review, book });
    }

    this.pendingReviewsCount = this.pendingReviewsWithBooks.length;
  }

  /**
   * Navega para a página de moderação de avaliações.
   */
  navigateToModeration(): void {
    this.router.navigate(['/reviews']);
  }

  /**
   * Navega para a página de reservas.
   */
  navigateToReservations(): void {
    this.router.navigate(['/reservations']);
  }
}
