export const EVENT_TYPES = [
  'wedding',
  'reception',
  'engagement',
  'corporate',
  'birthday',
  'private-party',
] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export const ENQUIRY_EVENT_TYPES = [...EVENT_TYPES, 'other'] as const;
export type EnquiryEventType = (typeof ENQUIRY_EVENT_TYPES)[number];

export const CITIES = [
  'Mumbai',
  'Delhi NCR',
  'Bengaluru',
  'Jaipur',
  'Udaipur',
  'Goa',
  'Hyderabad',
  'Pune',
] as const;
export type City = (typeof CITIES)[number];

export const AMENITIES = [
  'parking',
  'valet',
  'ac',
  'catering',
  'decor',
  'av',
  'bar',
  'rooms',
  'power-backup',
  'accessible',
] as const;
export type Amenity = (typeof AMENITIES)[number];

export const VENUE_TYPES = [
  'Lakeside palace',
  'Heritage haveli',
  'Beach resort',
  'Banquet hall',
  'Rooftop',
  'Garden lawn',
  'Conference venue',
  'Farmhouse',
] as const;
export type VenueType = (typeof VENUE_TYPES)[number];

export interface VenueImage {
  src: string;
  alt: string;
  credit: string;
}

export interface Venue {
  id: string;
  name: string;
  city: City;
  area: string;
  venueType: VenueType;
  tagline: string;
  description: string;
  eventTypes: readonly EventType[];
  capacity: { min: number; max: number };
  pricePerPlate: number;
  rentalFee: number;
  amenities: readonly Amenity[];
  highlights: readonly string[];
  images: readonly VenueImage[];
  rating: number;
  reviewCount: number;
  featured: boolean;
}