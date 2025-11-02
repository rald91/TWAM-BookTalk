import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddBookManual } from '../../components/book-add-manual/book-add-manual.component';
import { GoogleBooks } from '../../components/book-add-google/book-add-google.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-book-add',
  standalone: true,
  imports: [
    CommonModule,
    AddBookManual,
    GoogleBooks,
    NavbarComponent,
    SidebarComponent,
    FooterComponent,
  ],
  templateUrl: './book-add.component.html',
  styleUrls: ['./book-add.component.css'],
})
export class BookAddComponent {
  source: 'manual' | 'google' = 'google';

  /**
   * Define a origem do modo de adição de livros (manual ou Google).
   */
  setSource(mode: 'manual' | 'google') {
    this.source = mode;
  }
}
