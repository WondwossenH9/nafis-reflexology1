export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  features: string[];
  imageUrl: string;
  popular?: boolean;
  therapeutic?: boolean;
  targeted?: boolean;
}

export interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
