export type StudioCategory =
  | "Photo Studio"
  | "Film Stage"
  | "Podcast Lounge"
  | "Music Suite"
  | "Workshop";

export const STUDIO_CATEGORIES: {
  value: StudioCategory;
  label: string;
  cardTitle: string;
  description: string;
}[] = [
  {
    value: "Photo Studio",
    label: "Photo Studio",
    cardTitle: "Photo Studios",
    description: "Cyclorama walls, Profoto strobes & sunlit editorial lofts.",
  },
  {
    value: "Film Stage",
    label: "Film Stage",
    cardTitle: "Sound Stages",
    description: "Pre-lit DMX grids, chroma green walls & 4K cinema rigs.",
  },
  {
    value: "Podcast Lounge",
    label: "Podcast Lounge",
    cardTitle: "Podcast Rooms",
    description: "Multi-cam 4K suites, Shure mics & broadcast acoustics.",
  },
  {
    value: "Music Suite",
    label: "Music Suite",
    cardTitle: "Music Suites",
    description: "Isolated vocal booths, analog consoles & mastering rooms.",
  },
  {
    value: "Workshop",
    label: "Workshop",
    cardTitle: "Art Workshops",
    description: "Industrial maker lofts, north skylights & modular tables.",
  },
];

export const AMENITY_OPTIONS = [
  "Cyclorama Wall",
  "Pro Lighting Kit",
  "Green Screen",
  "Soundproof Booth",
  "4K Cinema Rig",
  "Rodecaster Pro",
  "Makeup & Dressing Room",
  "Client Green Room",
  "High-Speed Wi-Fi",
  "Freight Elevator",
  "Climate Control",
  "Acoustic Treatment",
  "Grand Piano / Instruments",
  "Overhead Grid",
  "LED Volume Wall",
  "SSL Console",
];

export interface StudioReview {
  author: string;
  authorEmail?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Studio {
  _id: string;
  title: string;
  category: StudioCategory | string;
  hourlyRate: number;
  securityDeposit: number;
  maxCapacity: number;
  location: string;
  imageUrl: string;
  gallery?: string[];
  amenities: string[];
  overview: string;
  ownerName: string;
  ownerEmail: string;
  ownerImage?: string;
  rating: number;
  reviewCount: number;
  reviews?: StudioReview[];
  createdAt: string;
  updatedAt?: string;
}

export type BookingStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export interface Booking {
  _id: string;
  studioId: string;
  studioTitle: string;
  studioImage: string;
  studioCategory: string;
  studioLocation: string;
  ownerEmail: string;
  ownerName: string;
  userEmail: string;
  userName: string;
  date: string;
  startTime: string;
  endTime: string;
  hours: number;
  hourlyRate: number;
  securityDeposit: number;
  totalAmount: number;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
}

export interface DashboardStats {
  totalListings: number;
  myBookingsCount: number;
  incomingBookingsCount: number;
  wishlistCount: number;
  hostRevenue: number;
}
