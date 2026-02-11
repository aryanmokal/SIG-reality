
export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  outcomes: string[];
  mode: 'Online' | 'Offline' | 'Hybrid';
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  isFiveStar: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  description: string;
}
