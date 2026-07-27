export interface Trip {
  id: string;
  amount: number;
  points: number;
  from: string;
  to: string;
  timestamp: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  totalSpent: number;
  points: number;
  totalTrips: number;
  createdAt: string;
  lastTrip: string | null;
  trips: Trip[];
}

export interface WelcomeModalData {
  customer: Customer;
  message: string;
}

export interface ReceiptModalData {
  customer: Customer;
  trip: Trip;
  message: string;
}
