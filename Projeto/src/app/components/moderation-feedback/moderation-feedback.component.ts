import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookReview } from '../../models/book-review.model';
import { Book } from '../../models/book.model';

export interface ModerationDetails {
  review: BookReview;
  book: Book;
  action: 'approved' | 'rejected';
}

@Component({
  selector: 'app-moderation-feedback',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './moderation-feedback.component.html',
  styleUrls: ['./moderation-feedback.component.css'],
})
export class ModerationFeedbackComponent {
  @Input() show: boolean = false;
  @Input() type: 'success' | 'error' = 'success';
  @Input() title: string = '';
  @Input() message: string = '';
  @Input() moderationDetails?: ModerationDetails;
  @Output() closed = new EventEmitter<void>();
  @Output() actionClicked = new EventEmitter<string>();

  /**
   * Emite um evento para fechar o modal de feedback de moderação.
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
   * Retorna uma string representando a classificação em estrelas.
   */
  getStarRating(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}
