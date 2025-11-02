import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookGridComponent } from '../../components/book-grid/book-grid.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    BookGridComponent,
    NavbarComponent,
    SidebarComponent,
    FooterComponent,
  ],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css'],
})
export class CatalogComponent implements OnInit {
  books: Book[] = [];

  constructor(
    private bookService: BookService,
    private route: ActivatedRoute
  ) {}

  /**
   * Inicializa o componente e carrega os livros com base nos parâmetros de pesquisa.
   */
  async ngOnInit(): Promise<void> {
    this.route.queryParams.subscribe(
      async (params: { [key: string]: string }) => {
        const searchQuery = params['search'];
        if (searchQuery) {
          this.books = await this.bookService.searchBooksByTitle(searchQuery);
        } else {
          this.books = await this.bookService.getAllBooks();
        }
      }
    );
  }

  /**
   * Realiza uma pesquisa de livros com base nos parâmetros de consulta.
   */
  async performSearch(): Promise<void> {
    const params = await firstValueFrom(this.route.queryParams);
    const searchQuery = params?.['search'] || '';
    if (searchQuery) {
      this.books = await this.bookService.searchBooksByTitle(searchQuery);
    } else {
      this.books = await this.bookService.getAllBooks();
    }
  }
}
