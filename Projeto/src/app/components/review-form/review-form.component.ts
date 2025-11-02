import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Book } from '../../models/book.model'; // Usa o teu modelo real
import { BookReview } from '../../models/book-review.model';
import { ModerationService } from '../../services/moderation.service';
import { v4 as uuidv4 } from 'uuid'; // Certifique-se de instalar a biblioteca uuid

@Component({
  selector: 'app-review-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './review-form.component.html',
  styleUrls: ['./review-form.component.css'],
})
export class ReviewFormComponent {
  @Input() book?: Book;
  private moderationService: ModerationService;

  rating = 0;
  reviewText = '';
  showSuccessModal = false;

  constructor(moderationService: ModerationService) {
    this.moderationService = moderationService;
  }
  /**
   * Define a classificação com base na estrela selecionada.
   */
  setRating(star: number) {
    this.rating = star;
  }

  /**
   * Cancela o formulário de avaliação e limpa os dados.
   */
  cancel() {
    this.rating = 0;
    this.reviewText = '';
    this.showSuccessModal = false;
    const parentComponent = (window as any).bookDetailsComponent;
    if (parentComponent) {
      parentComponent.showReviewForm = false;
    }
  }

  /**
   * Fecha o modal de sucesso e oculta o formulário de avaliação.
   */
  closeSuccessModal() {
    this.showSuccessModal = false; // Fechar o formulário após sucesso
    const parentComponent = (window as any).bookDetailsComponent;
    if (parentComponent) {
      parentComponent.showReviewForm = false;
    }
  }

  /**
   * Submete a avaliação para moderação e exibe o modal de sucesso.
   */
  async submitReview() {
    if (!this.book) return;

    const review: BookReview = {
      id: uuidv4(), // Certifique-se de importar e usar a função uuidv4 corretamente
      bookId: this.book.id,
      userId: localStorage.getItem('userId') || '',
      reviewerName: localStorage.getItem('userName') || '',
      reviewText: this.reviewText,
      rating: this.rating,
      reviewDate: new Date().toISOString(),
      status: 'pending',
    };

    await this.moderationService.createReview(review);
    // Mostrar modal de sucesso
    this.showSuccessModal = true;

    // Limpar formulário
    this.reviewText = '';
    this.rating = 0;
  }
}
