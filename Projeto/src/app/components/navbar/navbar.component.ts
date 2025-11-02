import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Book } from '../../models/book.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent {
  searchResults: Book[] = [];
  userName: string = '';
  userRole: string = '';

  constructor(private router: Router) {}

  /**
   * Realiza uma pesquisa de livros e navega para a página de catálogo.
   */
  async searchBooks(title: string): Promise<void> {
    if (title) {
      this.router.navigate(['/catalog'], { queryParams: { search: title } });
    }
  }

  /**
   * Inicializa os dados do utilizador a partir do armazenamento local.
   */
  ngOnInit() {
    this.userRole = localStorage.getItem('userRole') || '';
    this.userName = localStorage.getItem('userName') || '';
  }

  /**
   * Efetua o logout do utilizador e navega para a página de login.
   */
  logout(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    this.router.navigate(['/login']);
  }
}
