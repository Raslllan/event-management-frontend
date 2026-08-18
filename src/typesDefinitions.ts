export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
}

export interface Attendee {
  id: string;
  name: string;
  email: string;
  registrationStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
  registeredAt?: string;
}

export interface Event {
  id: string;
  name: string;
  description: string;
  event_date: string;
  event_type: string;
  max_attendees: number;
  registrationCount?: number;
  image?: string;
  location?: string;
  room?: string;
  organizer?: string;
  status?: 'UPCOMING' | 'PAST' | 'FULL';
  attendees?: Attendee[];
}

export interface Registration {
  id: string;
  eventId: string;
  eventName: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  linkedin?: string;
  education?: string;
  motivation?: string;
}

export interface RegistrationWithUser extends Registration {
  user: User;
}