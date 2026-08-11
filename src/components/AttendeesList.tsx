// src/components/AttendeesList.tsx
import { Event, Attendee } from '../typesDefinitions.ts';
interface AttendeesListProps {
  attendees: Attendee[];
  loading: boolean;
}

export default function AttendeesList({ attendees, loading }: AttendeesListProps) {
  return (
    <div className="mt-8 border-t pt-6">
      <h2 className="mb-4 text-xl font-semibold">
        👥 Attendees ({attendees.length})
      </h2>

      {loading ? (
        <p className="text-gray-500">Loading attendees...</p>
      ) : attendees.length === 0 ? (
        <p className="text-gray-500">No attendees registered yet.</p>
      ) : (
        <ul className="space-y-2">
          {attendees.map((attendee) => (
            <li
              key={attendee.id}
              className="flex items-center justify-between rounded-lg bg-gray-100 px-4 py-2"
            >
              <span className="font-medium">{attendee.name}</span>
              <span className="text-sm text-gray-600">{attendee.email}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}