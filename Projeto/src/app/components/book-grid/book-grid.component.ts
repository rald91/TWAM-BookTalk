import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-book-grid',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-grid.component.html',
  styleUrls: ['./book-grid.component.css'],
})
export class BookGridComponent {
  @Input() books: any[] = [];
  @Input() title: string = 'Catálogo de Livros';

  constructor() {}

  ngOnInit(): void {}

  /**
   * Retorna uma string com os nomes dos autores separados por vírgulas.
   */
  getAuthorsString(authors: string[]): string {
    return authors?.join(', ') || 'Autor desconhecido';
  }
}
