import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components//navbar/navbar.component';
import { SidebarComponent } from '../../components//sidebar/sidebar.component';
import { BookReservationComponent } from '../../components/book-reservation/book-reservation.component';
import { ReservationFeedbackComponent } from '../../components/reservation-feedback/reservation-feedback.component';
import { BookService } from '../../services/book.service';
import { ReservationService } from '../../services/reservation.service';
import { ModerationService } from '../../services/moderation.service';
import { Book } from '../../models/book.model';
import { BookReview } from '../../models/book-review.model';
import { BookReservation } from '../../models/book-reservation.model';
import { ReviewFormComponent } from '../../components//review-form/review-form.component';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [
    CommonModule,
    FooterComponent,
    NavbarComponent,
    SidebarComponent,
    RouterModule,
    BookReservationComponent,
    ReservationFeedbackComponent,
    ReviewFormComponent,
  ],
  templateUrl: './book-details.component.html',
  styleUrls: ['./book-details.component.css'],
})
export class BookDetailsComponent implements OnInit {
  book: Book | undefined;
  reviews: BookReview[] = [];
  averageRating: number = 0;
  userReservations: BookReservation[] = [];
  showCalendar: boolean = false;
  userRole: string = '';
  userId: string = '';
  userName: string = '';
  showReviewForm = false;

  /**
   * Alterna a visibilidade do formulário de avaliação.
   */
  toggleReviewForm() {
    this.showReviewForm = !this.showReviewForm;
  }

  /**
   * Fecha o formulário de avaliação.
   */
  closeReviewForm() {
    this.showReviewForm = false;
  }

  // Propriedades do modal de feedback
  showFeedback: boolean = false;
  feedbackType: 'success' | 'error' | 'confirm' = 'success';
  feedbackTitle: string = '';
  feedbackMessage: string = '';
  feedbackReservation?: BookReservation;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService,
    private reservationService: ReservationService,
    private moderationService: ModerationService
  ) {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    this.userRole = localStorage.getItem('userRole') || '';
    this.userId = localStorage.getItem('userId') || '1';
    this.userName = localStorage.getItem('userName') || 'Utilizador';
  }

  availabilityStatus: string = '';

  /**
   * Verifica a disponibilidade do livro para reserva.
   */
  async checkBookAvailability(): Promise<void> {
    if (!this.book) return;

    const today = new Date().toISOString().split('T')[0];
    const isAvailable = await this.reservationService.isBookAvailable(
      this.book.id,
      today,
      today
    );
    this.availabilityStatus = isAvailable
      ? 'Disponível para Reserva'
      : 'Indisponível de momento';
  }

  /**
   * Inicializa o componente e carrega os detalhes do livro.
   */
  async ngOnInit(): Promise<void> {
    // Disponibilizar referência do componente para acesso global
    (window as any).bookDetailsComponent = this;

    const bookId = this.route.snapshot.paramMap.get('id');
    if (bookId) {
      await this.loadBookDetails(bookId);
      await this.loadBookReviews(bookId);
      await this.loadAverageRating(bookId);
      await this.loadUserReservations();
      await this.checkBookAvailability();
    }
  }

  /**
   * Carrega os detalhes do livro com base no ID.
   */
  async loadBookDetails(bookId: string): Promise<void> {
    this.book = await this.bookService.getBookById(bookId);
  }

  /**
   * Carrega as avaliações do livro com base no ID.
   */
  async loadBookReviews(bookId: string): Promise<void> {
    this.reviews = await this.moderationService.getBookReviews(bookId);
  }

  /**
   * Carrega a classificação média do livro com base nas avaliações.
   */
  async loadAverageRating(bookId: string): Promise<void> {
    this.averageRating = await this.bookService.getBookAverageRating(bookId);
  }

  /**
   * Carrega as reservas ativas do utilizador.
   */
  async loadUserReservations(): Promise<void> {
    this.userReservations = await this.reservationService.getUserReservations(
      this.userId
    );
  }

  /**
   * Retorna uma string com os autores separados por vírgulas.
   */
  getAuthorsString(authors: string[]): string {
    return authors.join(', ');
  }

  /**
   * Retorna um array representando estrelas com base na classificação.
   */
  getStarsArray(rating: number): number[] {
    return Array(5)
      .fill(0)
      .map((_, i) => (i < Math.floor(rating) ? 1 : 0));
  }

  /**
   * Verifica se o utilizador tem uma reserva ativa para o livro.
   */
  hasActiveReservation(): boolean {
    if (!this.book) return false;
    return this.userReservations.some(
      (r) => r.bookId === this.book!.id && r.status === 'active'
    );
  }

  /**
   * Navega de volta para a página inicial.
   */
  goBack(): void {
    this.router.navigate(['/home']);
  }

  /**
   * Abre o calendário para selecionar datas de reserva.
   */
  reserveBook(): void {
    this.showCalendar = true;
  }

  /**
   * Verifica a disponibilidade do livro e cria uma reserva para as datas selecionadas.
   */
  async onDateSelected(dates: {
    startDate: string;
    endDate: string;
  }): Promise<void> {
    if (!this.book) return;

    const isAvailable = await this.reservationService.isBookAvailable(
      this.book.id,
      dates.startDate,
      dates.endDate
    );
    if (isAvailable) {
      await this.createReservation(dates);
    } else {
      alert('O livro não está disponível no período selecionado.');
    }
  }

  /**
   * Cria uma nova reserva para o livro.
   */
  async createReservation(dates: {
    startDate: string;
    endDate: string;
  }): Promise<void> {
    if (!this.book) return;

    const reservation: Omit<BookReservation, 'id'> = {
      bookId: this.book.id,
      userId: this.userId,
      userName: this.userName,
      bookTitle: this.book.title,
      bookImage: this.book.imageUrl,
      bookAuthors: this.book.authors,
      startDate: dates.startDate,
      endDate: dates.endDate,
      status: 'active',
    };

    const createdReservation = await this.reservationService.createReservation(
      reservation
    );
    this.showCalendar = false;
    this.showSuccessFeedback(createdReservation);
    await this.loadUserReservations();
  }

  /**
   * Fecha o calendário sem criar uma reserva.
   */
  onCalendarCancelled(): void {
    this.showCalendar = false;
  }

  /**
   * Mostra a confirmação para cancelar uma reserva ativa.
   */
  async cancelReservation(): Promise<void> {
    if (!this.book) return;

    const reservation = this.userReservations.find(
      (r) => r.bookId === this.book!.id && r.status === 'active'
    );
    if (reservation) {
      this.showCancelConfirmation(reservation);
    }
  }

  /**
   * Exibe o modal de confirmação para cancelar uma reserva.
   */
  showCancelConfirmation(reservation: BookReservation): void {
    this.feedbackType = 'confirm';
    this.feedbackTitle = 'Cancelar Reserva?';
    this.feedbackMessage = 'Tem a certeza que pretende cancelar esta reserva?';
    this.feedbackReservation = reservation;
    this.showFeedback = true;
  }

  /**
   * Cancela a reserva ativa após confirmação.
   */
  async confirmCancelReservation(): Promise<void> {
    const reservation = this.feedbackReservation;
    if (!reservation) return;

    await this.reservationService.cancelReservation(reservation.id);
    this.showCancelSuccessFeedback();
    await this.loadUserReservations();
  }

  /**
   * Retorna a reserva ativa do utilizador para o livro.
   */
  getActiveReservation(): BookReservation | undefined {
    if (!this.book) return undefined;
    return this.userReservations.find(
      (r) => r.bookId === this.book!.id && r.status === 'active'
    );
  }

  /**
   * Exibe o feedback de sucesso após criar uma reserva.
   */
  showSuccessFeedback(reservation: BookReservation): void {
    this.feedbackType = 'success';
    this.feedbackTitle = 'Reserva Confirmada!';
    this.feedbackMessage = 'A sua reserva foi criada com sucesso.';
    this.feedbackReservation = reservation;
    this.showFeedback = true;
  }

  /**
   * Exibe o feedback de sucesso após cancelar uma reserva.
   */
  showCancelSuccessFeedback(): void {
    this.feedbackType = 'success';
    this.feedbackTitle = 'Reserva Cancelada!';
    this.feedbackMessage = 'A sua reserva foi cancelada com sucesso.';
    this.feedbackReservation = undefined;
    this.showFeedback = true;
  }

  /**
   * Fecha o modal de feedback.
   */
  onFeedbackClosed(): void {
    this.showFeedback = false;
  }

  /**
   * Executa ações com base na interação do utilizador no modal de feedback.
   */
  onFeedbackAction(action: string): void {
    if (action === 'retry') {
      this.showFeedback = false;
      this.showCalendar = true;
    } else if (action === 'confirm') {
      this.confirmCancelReservation();
    }
  }
}
