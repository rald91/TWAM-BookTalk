import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BookReview } from '../../models/book-review.model';
import { Book } from '../../models/book.model';

export interface ReviewWithBook {
  review: BookReview;
  book: Book;
}

@Component({
  selector: 'app-reviews-pending-grid',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './reviews-pending-grid.component.html',
  styleUrls: ['./reviews-pending-grid.component.css'],
})
export class PendingReviewsGridComponent {
  @Input() reviews: ReviewWithBook[] = [];
  @Input() title: string = '';

  /**
   * Retorna uma string com os nomes dos autores separados por vírgulas.
   */
  getAuthorsString(authors?: string[]): string {
    return authors ? authors.join(', ') : '';
  }

  /**
   * Retorna uma string representando a classificação em estrelas.
   */
  getStarRating(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}
