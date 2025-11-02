import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { BookAddFeedbackModalComponent } from '../book-add-feedback/book-add-feedback.component';
import { Book } from '../../models/book.model';

import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-book-add-google',
  standalone: true,
  imports: [CommonModule, FormsModule, BookAddFeedbackModalComponent],
  templateUrl: './book-add-google.component.html',
  styleUrls: ['./book-add-google.component.css'],
})
export class GoogleBooks {
  showModal = false;
  addedBook: Book | null = null;

  constructor(private http: HttpClient, private bookService: BookService) {}

  search: string = '';
  results: any[] = [];

  /**
   * Pesquisa livros na API do Google Books com base na consulta do utilizador.
   */
  async searchBooks(): Promise<void> {
    const query = encodeURIComponent(this.search.trim());
    if (!query) return;

    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${query}`
    );
    const results = await response.json();
    this.results = results.items || [];
  }

  /**
   * Cria um novo livro com os dados obtidos da API do Google Books.
   */
  async createBook(book: any) {
    const formattedBook: Book = {
      id: uuidv4(),
      title: book.volumeInfo.title || '',
      authors: book.volumeInfo.authors || ['Desconhecido'],
      description: book.volumeInfo.description || '',
      publishedDate: book.volumeInfo.publishedDate || '',
      publisher: book.volumeInfo.publisher || '',
      categories: book.volumeInfo.categories || ['Indefinida'],
      language: book.volumeInfo.language || 'pt',
      isbn: book.volumeInfo.industryIdentifiers?.[0]?.identifier || '',
      imageUrl: book.volumeInfo.imageLinks?.thumbnail || '',
      source: 'google-books',
    };

    await this.bookService.addBook(formattedBook);
    this.addedBook = { ...formattedBook };
    this.showModal = true;
  }
}
