import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { BookDetailsComponent } from './pages/book-details/book-details.component';
import { PendingReviewsListComponent } from './pages/reviews/reviews.component';
import { BookAddComponent } from './pages/book-add/book-add.component';
import { ReservationsComponent } from './pages/reservations/reservations.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'catalog',
    component: CatalogComponent,
  },
  {
    path: 'book-details/:id',
    component: BookDetailsComponent,
  },
  {
    path: 'reviews',
    component: PendingReviewsListComponent,
  },
  {
    path: 'reservations',
    component: ReservationsComponent,
  },
  {
    path: 'book-add',
    component: BookAddComponent,
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
];
