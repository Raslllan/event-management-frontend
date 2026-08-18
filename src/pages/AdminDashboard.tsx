import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import toast from 'react-hot-toast';
import { api } from '../api';

interface Event {
  id: number;
  name: string;
  description: string;
  event_date: string;
  event_type: 'CONFERENCE' | 'WEBINAR' | 'WORKSHOP';
  max_attendees: number;
  registrationCount?: number;
  // Not documented in the API spec — displayed defensively in case the
  // live API returns it under either name.
  room?: string;
  location?: string;
}

const emptyForm = {
  name: '',
  description: '',
  event_date: '',
  max_attendees: '',
  event_type: 'CONFERENCE' as 'CONFERENCE' | 'WEBINAR' | 'WORKSHOP',
};

const PAGE_SIZE = 10;

export default function AdminDashboard() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Filters (spec requires search, type filter, date range filter + pagination)
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const hasFilters = Boolean(search.trim() || type || dateFrom || dateTo);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const data = await api.events.getAllAdmin({
        page,
        limit: PAGE_SIZE,
        search: search.trim() || undefined,
        type: type || undefined,
        dateFrom: dateFrom || undefined,
        dateTo: dateTo || undefined,
      });
      setEvents(data.items || []);
      setTotalPages(data.totalPages || 1);
      setTotal(data.total || 0);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search, type, dateFrom, dateTo]);

  const clearFilters = () => {
    setSearch('');
    setType('');
    setDateFrom('');
    setDateTo('');
    setPage(1);
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const closeCreateModal = () => {
    setShowCreateModal(false);
    setForm(emptyForm);
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.event_date || !form.max_attendees) {
      toast.error('Please fill in all required fields.');
      return;
    }

    const maxAttendees = Number(form.max_attendees);
    if (!Number.isFinite(maxAttendees) || maxAttendees <= 0) {
      toast.error('Capacity must be a positive number.');
      return;
    }

    setCreating(true);
    try {
      await api.events.create({
        name: form.name.trim(),
        description: form.description.trim(),
        max_attendees: maxAttendees,
        event_date: form.event_date,
        event_type: form.event_type,
      });
      toast.success('Event created successfully!');
      closeCreateModal();
      setPage(1);
      fetchEvents();
    } catch (err: any) {
      toast.error(err.message || 'Failed to create event');
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteEvent = async (event: Event) => {
    const confirmed = window.confirm(
      `Delete "${event.name}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    setDeletingId(event.id);
    try {
      await api.events.delete(event.id);
      toast.success('Event deleted successfully!');
      // If this was the last item on the current page, step back a page.
      if (events.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        fetchEvents();
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete event');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/registrations"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            All Registrations
          </Link>
          <Button
            className="bg-[#D4AF37] text-black hover:bg-[#B8912A] px-6 py-2 rounded-lg font-semibold"
            onClick={() => setShowCreateModal(true)}
          >
            + Create Event
          </Button>
        </div>
      </div>

      <div className="mb-6 grid gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_160px_160px_160px_auto]">
        <label className="block text-xs">
          <span className="mb-1 block text-gray-400">Search</span>
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search events..."
            aria-label="Search events"
            className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-950 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
            className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-950 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">All types</option>
            <option value="CONFERENCE">Conference</option>
            <option value="WEBINAR">Webinar</option>
            <option value="WORKSHOP">Workshop</option>
          </select>
        </label>

        {/* Date RANGE filter — two separate inputs on purpose: everything
            between "From" and "To" (inclusive) is shown. Leave either blank
            for an open-ended range. */}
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
            className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-950 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
            className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-950 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>

        <label className="block text-xs">
          <span className="mb-1 block text-transparent select-none">Clear</span>
          <button
            type="button"
            onClick={clearFilters}
            disabled={!hasFilters}
            className="h-10 w-full rounded-lg border border-gray-300 px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear
          </button>
        </label>
      </div>

      <div className="bg-white rounded shadow overflow-hidden mt-6">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead className="font-bold text-gray-700">Name</TableHead>
              <TableHead className="font-bold text-gray-700">Date</TableHead>
              <TableHead className="font-bold text-gray-700">Type</TableHead>
              <TableHead className="font-bold text-gray-700">Room</TableHead>
              <TableHead className="font-bold text-gray-700">Capacity</TableHead>
              <TableHead className="font-bold text-gray-700">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-gray-500 py-8">
                  Loading events...
                </TableCell>
              </TableRow>
            ) : events.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-gray-500 py-8">
                  {hasFilters ? 'No events match your filters.' : 'No events available. Create one above!'}
                </TableCell>
              </TableRow>
            ) : (
              events.map((event) => {
                const isPast = new Date(event.event_date) < new Date();
                return (
                  <TableRow key={event.id}>
                    <TableCell className="font-medium">
                      {event.name}
                      {isPast && (
                        <span className="ml-2 rounded-full bg-gray-200 px-2 py-0.5 text-[10px] font-semibold uppercase text-gray-600">
                          Past
                        </span>
                      )}
                    </TableCell>
                    <TableCell className={isPast ? 'text-gray-400' : ''}>
                      {new Date(event.event_date).toLocaleString()}
                    </TableCell>
                    <TableCell>{event.event_type}</TableCell>
                    <TableCell>{event.room || event.location || '—'}</TableCell>
                    <TableCell>
                      {event.registrationCount ?? 0} / {event.max_attendees}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Link
                          to={`/admin/events/${event.id}/attendees`}
                          className="text-blue-600 hover:underline text-sm font-medium"
                        >
                          View Attendees
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDeleteEvent(event)}
                          disabled={deletingId === event.id}
                          className="text-red-600 hover:underline text-sm font-medium disabled:opacity-50"
                        >
                          {deletingId === event.id ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {!loading && totalPages > 1 && (
        <nav className="mt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page <= 1}
            className="rounded border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm text-gray-500">
            Page {page} of {totalPages} ({total} total)
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page >= totalPages}
            className="rounded border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </nav>
      )}

      {/* Create Event Modal */}
      <Dialog open={showCreateModal} onOpenChange={(open) => (open ? setShowCreateModal(true) : closeCreateModal())}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Event</DialogTitle>
          </DialogHeader>
          <form className="space-y-4 py-4" onSubmit={handleCreateEvent}>
            <div className="space-y-2">
              <Label htmlFor="name">Event Name</Label>
              <Input
                id="name"
                placeholder="Event Name *"
                className="border-gray-300"
                value={form.name}
                onChange={handleFormChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                placeholder="Event Description *"
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                rows={3}
                value={form.description}
                onChange={handleFormChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event_type">Event Type</Label>
              <select
                id="event_type"
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                value={form.event_type}
                onChange={handleFormChange}
              >
                <option value="CONFERENCE">Conference</option>
                <option value="WEBINAR">Webinar</option>
                <option value="WORKSHOP">Workshop</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="max_attendees">Capacity</Label>
              <Input
                id="max_attendees"
                type="number"
                min={1}
                placeholder="Max Attendees *"
                className="border-gray-300"
                value={form.max_attendees}
                onChange={handleFormChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event_date">Date & Time</Label>
              <Input
                id="event_date"
                type="datetime-local"
                className="border-gray-300"
                value={form.event_date}
                onChange={handleFormChange}
                required
              />
            </div>
            <DialogFooter className="flex gap-2 mt-4">
              <Button type="submit" disabled={creating} className="bg-[#D4AF37] text-black hover:bg-[#B8912A]">
                {creating ? 'Creating...' : 'Create'}
              </Button>
              <Button type="button" variant="outline" onClick={closeCreateModal}>
                Cancel
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
