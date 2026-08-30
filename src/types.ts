export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export interface Bonus {
  id: number;
  title: string;
  description: string;
  originalPrice: string;
  image: string;
  tag: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}
