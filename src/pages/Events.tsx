import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuthStore } from '../store/authStore';

interface Event {
  id: number;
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
}

const EVENT_TYPES = ['CONFERENCE', 'WEBINAR', 'WORKSHOP'];

export default function Events() {
  const { token, user } = useAuthStore();
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const canGoBack = page > 1;
  const canGoForward = page < totalPages;
  const hasFilters = useMemo(
    () => Boolean(search.trim() || type || dateFrom || dateTo),
    [search, type, dateFrom, dateTo]
  );

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchEvents = async () => {
      setLoading(true);
      try {
        const res = await api.events.getUpcoming({
          search,
          type,
          page,
          limit: 9,
          dateFrom: dateFrom || undefined,
          dateTo: dateTo || undefined,
        });
        setEvents(res.items);
        setTotalPages(res.totalPages || 1);
      } catch (err: any) {
        console.error(err);
        if (err.message?.includes('401')) navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [navigate, page, search, token, type, dateFrom, dateTo]);

  const clearFilters = () => {
    setSearch('');
    setType('');
    setDateFrom('');
    setDateTo('');
    setPage(1);
  };

  if (!token) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-gray-500">
        Redirecting to login...
      </div>
    );
  }

  const isAdmin = user?.role === 'ADMIN';

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-8 flex flex-col gap-4 border-b border-gray-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-950">Digit Events</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600">
            Browse conferences, webinars, and workshops open for registration.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {isAdmin && (
            <Link
              to="/admin/dashboard"
              className="rounded-lg bg-[#D4AF37] px-4 py-2 font-semibold text-black hover:bg-[#B8912A]"
            >
              Admin Dashboard
            </Link>
          )}

          <div className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 shadow-sm">
            Page <span className="font-semibold text-gray-950">{page}</span> of{' '}
            <span className="font-semibold text-gray-950">{totalPages}</span>
          </div>
        </div>
      </section>

      <section className="mb-6 grid gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_180px_160px_160px_auto]">
        <label className="block text-xs">
          <span className="mb-1 block text-gray-400">Search</span>
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            aria-label="Search events"
            className="h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-950 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>

        <label className="block text-xs">
          <span className="mb-1 block text-gray-400">Type</span>
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by event type"
            className="h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-950 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">All types</option>
            {EVENT_TYPES.map((eventType) => (
              <option key={eventType} value={eventType}>
                {eventType}
              </option>
            ))}
          </select>
        </label>

        {/* Date RANGE filter — two inputs on purpose: shows events between
            "From" and "To" (inclusive). Leave either blank for open-ended. */}
        <label className="block text-xs">
          <span className="mb-1 block text-gray-400">From</span>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
              setPage(1);
            }}
            aria-label="From date"
            className="h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-950 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>

        <label className="block text-xs">
          <span className="mb-1 block text-gray-400">To</span>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
              setPage(1);
            }}
            aria-label="To date"
            className="h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-950 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>

        <label className="block text-xs">
          <span className="mb-1 block text-transparent select-none">Clear</span>
          <button
            type="button"
            onClick={clearFilters}
            disabled={!hasFilters}
            className="h-11 w-full rounded-lg border border-gray-300 px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear
          </button>
        </label>
      </section>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-56 animate-pulse rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="mb-4 h-4 w-24 rounded bg-gray-200" />
              <div className="mb-3 h-6 w-3/4 rounded bg-gray-200" />
              <div className="mb-2 h-4 w-full rounded bg-gray-200" />
              <div className="mb-8 h-4 w-5/6 rounded bg-gray-200" />
              <div className="mt-auto h-10 rounded bg-gray-100" />
            </div>
          ))}
        </div>
      ) : events.length === 0 ? (
        <section className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
          <h2 className="text-lg font-semibold text-gray-950">No events found</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-600">
            Try adjusting your search or event type to see more upcoming events.
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-lg bg-gray-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Clear filters
            </button>
          )}
        </section>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => {
            const registered = event.registrationCount ?? 0;
            const capacity = Math.max(event.max_attendees || 0, 1);
            const attendancePercent = Math.min(Math.round((registered / capacity) * 100), 100);

            return (
              <Link
                key={event.id}
                to={`/events/${event.id}`}
                className="group flex min-h-[420px] flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="h-48 w-full overflow-hidden">
                  <img
                    src={
                      event.image ||
                      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678"
                    }
                    alt={event.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {event.event_type}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(event.event_date).toLocaleDateString()}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-950 group-hover:text-blue-700">
                    {event.name}
                  </h2>

                  <p className="mt-2 line-clamp-3 text-sm text-gray-600">
                    {event.description || "No description available"}
                  </p>

                  <div className="mt-4 space-y-2 text-sm text-gray-600">
                    {(event.room || event.location) && (
                      <div className="flex gap-2">
                        📍
                        <span>{event.room || event.location}</span>
                      </div>
                    )}
                    {event.organizer && (
                      <div className="flex gap-2">
                        👤
                        <span>{event.organizer}</span>
                      </div>
                    )}
                    <div className="flex gap-2">
                      👥
                      <span>
                        {event.registrationCount ?? 0}/{event.max_attendees} Attendees
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto pt-5">
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium">Attendance</span>
                      <span>
                        {Math.round(
                          ((event.registrationCount ?? 0) /
                            Math.max(event.max_attendees, 1)) *
                            100
                        )}
                        %
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full bg-blue-600"
                        style={{
                          width: `${
                            Math.min(
                              ((event.registrationCount ?? 0) /
                                Math.max(event.max_attendees, 1)) *
                                100,
                              100
                            )
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {!loading && totalPages > 1 && (
        <nav className="mt-8 flex items-center justify-between border-t border-gray-200 pt-5">
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(current - 1, 1))}
            disabled={!canGoBack}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-gray-300 px-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>

          <span className="text-sm text-gray-500">
            {events.length} event{events.length === 1 ? '' : 's'} shown
          </span>

          <button
            type="button"
            onClick={() => setPage((current) => Math.min(current + 1, totalPages))}
            disabled={!canGoForward}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-gray-300 px-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </nav>
      )}
    </main>
  );
}