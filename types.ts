export interface TripPlan {
  id: string;
  destination: string;
  days: number;
  budget: number;
  itinerary: {
    day: number;
    title: string;
    activities: string[];
  }[];
  hotels: {
    name: string;
    description: string;
  }[];
  food: {
    name:string;
    description: string;
  }[];
  tips: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
}

export interface Hotel {
  id: number;
  name: string;
  location: string;
  price: number;
  rating: number;
  image: string;
}