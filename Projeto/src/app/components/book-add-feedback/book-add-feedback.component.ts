import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-add-feedback',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-add-feedback.component.html',
  styleUrls: ['./book-add-feedback.component.css'],
})
export class BookAddFeedbackModalComponent {
  @Input() show: boolean = false;
  @Input() type: 'success' | 'error' = 'success';
  @Input() title: string = '';
  @Input() message: string = '';
  @Input() book: any;
  @Output() closed = new EventEmitter<void>();

  /**
   * Emite um evento para fechar o modal de feedback.
   */
  close() {
    this.closed.emit();
  }
}
