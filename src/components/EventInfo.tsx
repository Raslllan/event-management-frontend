import type { Event, Attendee } from '../typesDefinitions.ts';
interface EventInfoProps {
  event: Event;
}

export default function EventInfo({ event }: EventInfoProps) {
  return (
    <>
      <span className="rounded-lg bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
        {event.event_type}
      </span>

      <h1 className="mt-4 text-3xl font-bold text-gray-950">
        {event.name}
      </h1>

      <p className="mt-3 text-gray-600">
        {event.description || 'No description available'}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-lg bg-gray-100 p-4">
          📅 Date
          <br />
          <b>{new Date(event.event_date).toLocaleDateString()}</b>
        </div>

        <div className="rounded-lg bg-gray-100 p-4">
          ⏰ Time
          <br />
          <b>{new Date(event.event_date).toLocaleTimeString()}</b>
        </div>

        <div className="rounded-lg bg-gray-100 p-4">
          📍 Room / Location
          <br />
          <b>{(event as any).room || event.location || 'Not specified'}</b>
        </div>

        <div className="rounded-lg bg-gray-100 p-4">
          👤 Organizer
          <br />
          <b>{event.organizer || 'SAMA '}</b>
        </div>

        <div className="col-span-2 rounded-lg bg-gray-100 p-4">
          👥 Capacity
          <br />
          <b>
            {event.registrationCount || 0} / {event.max_attendees}
          </b>
        </div>
      </div>
    </>
  );
}