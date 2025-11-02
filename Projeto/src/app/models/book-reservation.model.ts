export type BookReservation = {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  bookTitle?: string;
  bookAuthors?: string[];
  bookImage?: string;
  startDate: string; // formato YYYY-MM-DD
  endDate: string; // formato YYYY-MM-DD
  status: 'active' | 'cancelled';
};
