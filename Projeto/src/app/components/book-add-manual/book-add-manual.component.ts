import { Component } from '@angular/core';
import { Book } from '../../models/book.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { BookAddFeedbackModalComponent } from '../book-add-feedback/book-add-feedback.component';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-book-add-manual',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    BookAddFeedbackModalComponent,
  ],
  templateUrl: './book-add-manual.component.html',
  styleUrls: ['./book-add-manual.component.css'],
})
export class AddBookManual {
  book: Book = {
    id: '',
    title: '',
    authors: [],
    description: '',
    publishedDate: '',
    publisher: '',
    categories: [],
    language: 'pt',
    isbn: '',
    imageUrl: '',
    source: 'manual',
  };

  imagemSelecionada: File | null = null;
  showModal = false;
  addedBook: Book | null = null;

  constructor(private bookService: BookService, private router: Router) {}

  /**
   * Cria um novo livro manualmente e exibe o modal de feedback.
   */
  async createBook(): Promise<void> {
    this.book.id = uuidv4();

    await this.bookService.addBook(this.book);
    this.addedBook = { ...this.book };
    this.showModal = true;
    this.clearBook();
  }

  /**
   * Limpa os campos do formulário de adição de livro.
   */
  clearBook(): void {
    this.book = {
      id: '',
      title: '',
      authors: [],
      description: '',
      publishedDate: '',
      publisher: '',
      categories: [],
      language: 'pt',
      isbn: '',
      imageUrl: '',
      source: 'manual',
    };
  }

  /**
   * Fecha o modal de feedback e limpa os dados do livro adicionado.
   */
  onModalClosed(): void {
    this.showModal = false;
    this.addedBook = null;
  }
}
