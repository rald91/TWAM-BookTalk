export type Book = {
  id: string;
  title: string;
  authors: string[];
  description: string;
  publishedDate: string;
  publisher: string;
  categories: string[];
  language: string;
  isbn: string;
  imageUrl: string;
  source: 'google-books' | 'manual';
};
