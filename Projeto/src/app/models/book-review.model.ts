export type BookReview = {
  id: string;
  bookId: string;
  userId: string;
  reviewerName: string;
  rating: number; // 1-5
  reviewText: string;
  reviewDate: string;
  status: 'pending' | 'approved' | 'rejected';
};
