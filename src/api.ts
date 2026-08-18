import { useAuthStore } from './store/authStore';

interface User {
  id?: number;
  firstName?: string;
  lastName?: string;
  email: string;
  role?: 'USER' | 'ADMIN';
  dateOfBirth?: string;
}

interface Event {
  id: number;
  name: string;
  description: string;
  event_date: string;
  event_type: 'CONFERENCE' | 'WEBINAR' | 'WORKSHOP';
  max_attendees: number;
  registrationCount?: number;
  creator?: {
    id: number;
    email: string;
    role: string;
  };
}

interface Registration {
  id: number;
  eventId: number;
  userId: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  linkedin_profile?: string;
  education_level?: 'HIGH_SCHOOL' | 'BACHELORS' | 'MASTERS' | 'PHD' | 'OTHER';
  motivation?: string;
  registered_at: string;
  user?: {
    id: number;
    email: string;
    firstName?: string;
    lastName?: string;
    role: string;
  };
}

interface PaginatedResponse<T> {
  message: string;
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
  nextPage: number | null;
  prevPage: number | null;
}

// GET /registrations/event/{eventId} returns the array under "attendees",
// not "items" like every other paginated endpoint — the API is inconsistent
// here, so it needs its own type instead of reusing PaginatedResponse.
interface AttendeesResponse<T> {
  message: string;
  attendees: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
  nextPage: number | null;
  prevPage: number | null;
}

// Configurable via .env: VITE_API_URL=https://your-api-host
const API_BASE =
  import.meta.env.VITE_API_URL || 'https://events-management-api-847aeb3c849e.hosted.ghaymah.systems';

async function fetchClient<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = useAuthStore.getState().token;
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };
  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || `HTTP error ${res.status}`);
  }
  return res.json();
}

export const api = {
  auth: {
    login: (data: { email: string; password: string }) =>
      // NOTE: the API only returns { message, access_token } here — no user
      // object. The frontend decodes the JWT itself (see src/lib/jwt.ts) to
      // recover id/email/role, since there's no /auth/me endpoint either.
      fetchClient<{ message: string; access_token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    register: (data: {
      firstName: string;
      lastName: string;
      email: string;
      password: string;
      dateOfBirth: string;
    }) =>
      fetchClient<{ message: string; user: User }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },
  events: {
    getUpcoming: (params?: {
      page?: number;
      limit?: number;
      search?: string;
      type?: string;
      dateFrom?: string;
      dateTo?: string;
    }) =>
      fetchClient<PaginatedResponse<Event>>(
        `/events/upcoming?${new URLSearchParams(params as any)}`
      ),
    getAllAdmin: (params?: {
      page?: number;
      limit?: number;
      search?: string;
      type?: string;
      dateFrom?: string;
      dateTo?: string;
    }) =>
      fetchClient<PaginatedResponse<Event>>(
        `/events?${new URLSearchParams(params as any)}`
      ),
    getOne: (id: number) =>
      fetchClient<Event & { message: string }>(`/events/${id}`),
    create: (data: {
      name: string;
      description: string;
      max_attendees: number;
      event_date: string;
      event_type: 'CONFERENCE' | 'WEBINAR' | 'WORKSHOP';
    }) =>
      fetchClient<{ message: string; event: Event }>('/events', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    delete: (id: number) =>
      fetchClient<{ message: string }>(`/events/${id}`, { method: 'DELETE' }),
    getAttended: () =>
      fetchClient<{
        message: string;
        events: {
          event: Event;
          registrationStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
          attendanceStatus: 'PENDING' | 'APPROVED' | 'COMPLETED';
        }[];
      }>('/events/attended'),
  },
  registrations: {
    register: (eventId: number, data: {
      linkedinProfile?: string;
      educationLevel?: 'HIGH_SCHOOL' | 'BACHELORS' | 'MASTERS' | 'PHD' | 'OTHER';
      motivation?: string;
    }) =>
      fetchClient<{
        message: string;
        registrationId: number;
        status: 'PENDING';
        eventId: number;
        userId: number;
      }>(`/registrations/${eventId}`, {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    approve: (registrationId: number) =>
      fetchClient<{
        message: string;
        registration: Registration;
      }>(`/registrations/${registrationId}/approve`, {
        method: 'PATCH',
      }),
    getAttendees: (eventId: number, params?: { page?: number; limit?: number }) =>
      fetchClient<AttendeesResponse<Registration>>(
        `/registrations/event/${eventId}?${new URLSearchParams(params as any)}`
      ),
  },
};