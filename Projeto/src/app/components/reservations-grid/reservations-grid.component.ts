import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BookReservation } from '../../models/book-reservation.model';

@Component({
  selector: 'app-reservations-grid',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './reservations-grid.component.html',
  styleUrls: ['./reservations-grid.component.css'],
})
export class ReservationsGridComponent {
  @Input() reservations: BookReservation[] = [];
  @Input() title: string = '';

  /**
   * Retorna uma string com os nomes dos autores separados por vírgulas.
   */
  getAuthorsString(authors?: string[]): string {
    return authors ? authors.join(', ') : '';
  }
}
