import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
});

export interface Destination {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
  rating: number;
  features: string[];
  location: string;
}

export interface FeaturedTour {
  id: number;
  title: string;
  description: string;
  price: number;
  duration: string;
  rating: number;
  imageUrl: string;
}

export const getDestinations = () => api.get<Destination[]>('/destinations');
export const getFeaturedTours = () => api.get<FeaturedTour[]>('/featured');
export const getDestinationById = (id: number) => api.get<Destination>(`/destinations/${id}`);
export const createBooking = (data: any) => api.post('/bookings', data);

export default api;
