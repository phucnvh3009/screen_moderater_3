export interface TicketTier {
  tierName: string;
  description: string;
  price: number;
  leftCount: string; // e.g. "250 Left", "Unlimited"
}

export interface EventModel {
  id: string; // e.g., "#EV-1001"
  title: string;
  organizer: string;
  startTime: string; // "19:00"
  dateFormatted: string; // "Oct 24, 2026"
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  category: string; // e.g. "Live Music"
  interestedCount: string; // "2.4k"
  detailDescription: string;
  imageUrl: string;
  doorsOpen: string;
  duration: string;
  venueName: string;
  venueAddress: string;
  venueMaxCapacity: string;
  venueMapImage: string;
  tickets: TicketTier[];
  notes?: string;
  moderatedAt?: string;
  moderatorName?: string;
  rejectionReason?: string;
}

export interface OrganizerModel {
  id: string;
  name: string;
  tier: 'Enterprise' | 'Individual' | 'Premium' | 'Standard';
  type: string; // e.g. "person" or "storefront"
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  email: string;
  appliedDate: string;
  // schema fields
  fullName?: string;
  phone?: string;
  avatarUrl?: string;
  companyName?: string;
  taxCode?: string;
  bankAccount?: string;
  rejectionReason?: string;
}

export interface ActivityModel {
  id: string;
  title: string;
  details: string;
  timeAgo: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  imageUrl: string;
}

export interface ModeratorProfile {
  id: string;
  name: string;
  fullName: string;
  dob: string;
  email: string;
  phone: string;
  avatarUrl: string;
  role: string;
}
