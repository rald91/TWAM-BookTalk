import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent {
  isCollapsed: boolean = false;
  isBibliotecario: boolean = false;

  menuItems = [
    { label: 'Página Inicial', icon: 'bi-house', route: '/home' },
    { label: 'Catálogo', icon: 'bi-book', route: '/catalog' },
    { label: 'Reservas', icon: 'bi-calendar-check', route: '/reservations' },
    { label: 'Reviews', icon: 'bi-star', route: '/reviews' },
    { label: 'Estatísticas', icon: 'bi-bar-chart', route: '/statistics' },
    { label: 'Sobre nós', icon: 'bi-info-circle', route: '/about' },
  ];

  /**
   * Inicializa o componente e define o papel do utilizador.
   */
  constructor() {
    const role = localStorage.getItem('userRole');
    this.isBibliotecario = role === 'Bibliotecário';

    if (this.isBibliotecario) {
      this.menuItems.push({
        label: 'Adicionar Livro',
        icon: 'bi-plus-circle',
        route: '/book-add',
      });
    }
  }
}
