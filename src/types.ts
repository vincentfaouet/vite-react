export type PageView = 'home' | 'destinations' | 'trips' | 'trip-detail';
export type TripTab = 'itinerary' | 'budget' | 'packing';

export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  tags: string[];
  rating: number;
  gradient: string;
  emoji: string;
}

export interface Activity {
  id: string;
  time: string;
  title: string;
  description: string;
  type: 'transport' | 'accommodation' | 'sightseeing' | 'food' | 'activity';
}

export interface ItineraryDay {
  id: string;
  date: string;
  activities: Activity[];
}

export type ExpenseCategory = 'transport' | 'accommodation' | 'food' | 'activity' | 'shopping' | 'other';

export interface Expense {
  id: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  date: string;
}

export interface PackingItem {
  id: string;
  category: string;
  name: string;
  packed: boolean;
  quantity: number;
}

export interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  notes: string;
  coverEmoji: string;
  budget: number;
  itinerary: ItineraryDay[];
  expenses: Expense[];
  packingItems: PackingItem[];
}
