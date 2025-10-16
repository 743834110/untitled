export interface Destination {
  id: string
  name: string
  description: string
  images: string[]
  price: number
  location: string
  category: 'beach' | 'mountain' | 'city'
  highlights: string[]
  rating: number
}

export interface BookingForm {
  startDate: string
  endDate: string
  guests: number
  roomType: string
  extras: string[]
}

export interface UserInfo {
  name: string
  email: string
  phone: string
  specialRequests?: string
}
