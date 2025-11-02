import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import {
  ModerationFeedbackComponent,
  ModerationDetails,
} from '../../components/moderation-feedback/moderation-feedback.component';
import { ModerationService } from '../../services/moderation.service';
import { BookService } from '../../services/book.service';
import { BookReview } from '../../models/book-review.model';
import { Book } from '../../models/book.model';

type ReviewWithBook = {
  review: BookReview;
  book: Book;
};

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FooterComponent,
    NavbarComponent,
    SidebarComponent,
    ModerationFeedbackComponent,
  ],
  templateUrl: './reviews.component.html',
  styleUrls: ['./reviews.component.css'],
})
export class PendingReviewsListComponent implements OnInit {
  userRole: string | null = null;
  pendingReviews: ReviewWithBook[] = [];
  selectedReview: ReviewWithBook | null = null;
  showModerationModal: boolean = false;
  showConfirmationDialog: boolean = false;
  moderationAction: 'approve' | 'reject' | null = null;
  rejectionReason: string = '';
  showReasonField: boolean = false;

  // Feedback modal properties
  showFeedbackModal: boolean = false;
  feedbackType: 'success' | 'error' = 'success';
  feedbackTitle: string = '';
  feedbackMessage: string = '';
  feedbackDetails?: ModerationDetails;

  constructor(
    private moderationService: ModerationService,
    private bookService: BookService
  ) {
    this.userRole = localStorage.getItem('userRole');
  }

  /**
   * Inicializa o componente e carrega as avaliações pendentes.
   */
  async ngOnInit(): Promise<void> {
    await this.loadPendingReviews();
  }

  /**
   * Carrega as avaliações pendentes com base no papel do utilizador.
   */
  private async loadPendingReviews(): Promise<void> {
    this.pendingReviews = [];
    const userRole = localStorage.getItem('userRole');
    const userId = localStorage.getItem('userId');

    let reviews: BookReview[] = [];

    if (userRole === 'Bibliotecário') {
      reviews = await this.moderationService.getPendingReviews();
    } else if (userRole === 'Estudante' && userId) {
      reviews = await this.moderationService.getUserReviews(userId);
    }

    for (const review of reviews) {
      const book = await this.bookService.getBookById(review.bookId);
      this.pendingReviews.push({ review, book });
    }
  }

  /**
   * Abre o modal de moderação para a avaliação selecionada.
   */
  openModerationModal(reviewWithBook: ReviewWithBook): void {
    this.selectedReview = reviewWithBook;
    this.showModerationModal = true;
    this.rejectionReason = '';
    this.showReasonField = false;
  }

  /**
   * Fecha o modal de moderação e limpa os dados.
   */
  closeModerationModal(): void {
    this.showModerationModal = false;
    this.selectedReview = null;
    this.moderationAction = null;
    this.rejectionReason = '';
    this.showReasonField = false;
  }

  /**
   * Define a ação de aprovação para a avaliação selecionada.
   */
  approve(): void {
    this.moderationAction = 'approve';
    this.showConfirmationDialog = true;
  }

  /**
   * Define a ação de rejeição para a avaliação selecionada.
   */
  reject(): void {
    this.moderationAction = 'reject';
    this.showReasonField = true;
  }

  /**
   * Exibe o diálogo de confirmação para rejeitar a avaliação.
   */
  confirmReject(): void {
    this.showConfirmationDialog = true;
  }

  /**
   * Confirma a ação de moderação (aprovação ou rejeição) para a avaliação selecionada.
   */
  async confirmAction(): Promise<void> {
    if (!this.selectedReview || !this.moderationAction) return;

    if (this.moderationAction === 'approve') {
      await this.moderationService.approveReview(this.selectedReview.review.id);
      this.handleModerationSuccess('approved');
    } else if (this.moderationAction === 'reject') {
      await this.moderationService.rejectReview(
        this.selectedReview.review.id,
        this.rejectionReason
      );
      this.handleModerationSuccess('rejected');
    }
  }

  /**
   * Trata o sucesso da moderação e atualiza a lista de avaliações pendentes.
   */
  private handleModerationSuccess(action: 'approved' | 'rejected'): void {
    if (!this.selectedReview) return;

    this.feedbackDetails = {
      review: this.selectedReview.review,
      book: this.selectedReview.book,
      action: action,
    };

    this.pendingReviews = this.pendingReviews.filter(
      (item) => item.review.id !== this.selectedReview!.review.id
    );

    this.closeModerationModal();
    this.showConfirmationDialog = false;

    this.feedbackType = 'success';
    this.feedbackTitle = 'Moderação Concluída!';
    this.feedbackMessage = `A review foi ${
      action === 'approved' ? 'aprovada' : 'rejeitada'
    } com sucesso.`;
    this.showFeedbackModal = true;
  }

  /**
   * Cancela o diálogo de confirmação e limpa a ação de moderação.
   */
  cancelConfirmation(): void {
    this.showConfirmationDialog = false;
    this.moderationAction = null;
  }

  /**
   * Retorna uma string representando a classificação em estrelas.
   */
  getStarRating(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  /**
   * Fecha o modal de feedback e limpa os detalhes.
   */
  onFeedbackClosed(): void {
    this.showFeedbackModal = false;
    this.feedbackDetails = undefined;
  }

  /**
   * Executa ações com base na interação do utilizador no modal de feedback.
   */
  onFeedbackAction(action: string): void {
    if (action === 'retry' && this.selectedReview && this.moderationAction) {
      this.confirmAction();
    }
  }
}
