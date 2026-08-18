import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import toast from 'react-hot-toast';

interface Registration {
  id: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  linkedin_profile?: string;
  education_level?: string;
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

interface EventSummary {
  id: number;
  name: string;
}

interface Row {
  event: EventSummary;
  registration: Registration;
}


export default function AdminAllRegistrations() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const fetchAll = async () => {
    setLoading(true);
    try {
      const eventsRes = await api.events.getAllAdmin({ page: 1, limit: 100 });
      const events = eventsRes.items || [];

      const results = await Promise.all(
        events.map(async (event: any) => {
          try {
            const data = await api.registrations.getAttendees(event.id, {
              page: 1,
              limit: 100,
            });
            return (data.attendees || []).map((registration: Registration) => ({
              event: { id: event.id, name: event.name },
              registration,
            }));
          } catch {
          
            return [] as Row[];
          }
        })
      );

      const flattened = results.flat();
      // Most recent registrations first.
      flattened.sort(
        (a, b) =>
          new Date(b.registration.registered_at || 0).getTime() -
          new Date(a.registration.registered_at || 0).getTime()
      );
      setRows(flattened);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load registrations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleApprove = async (registrationId: number) => {
    try {
      await api.registrations.approve(registrationId);
      setRows((prev) =>
        prev.map((row) =>
          row.registration.id === registrationId
            ? { ...row, registration: { ...row.registration, status: 'APPROVED' } }
            : row
        )
      );
      toast.success('Registration approved successfully!');
    } catch (err: any) {
      toast.error('Failed to approve: ' + err.message);
    }
  };

  const filteredRows = rows.filter((row) => {
    const matchesStatus = !statusFilter || row.registration.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      row.event.name.toLowerCase().includes(q) ||
      row.registration.user?.email?.toLowerCase().includes(q) ||
      row.registration.user?.firstName?.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold">All Registrations</h1>
          <p className="text-sm text-gray-500">
            Every registration across every event, in one place.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchAll}
            className="rounded border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Refresh
          </button>
          <Link to="/admin/dashboard" className="text-blue-500 hover:underline text-sm">
            ← Back to Dashboard
          </Link>
        </div>
      </div>

      <div className="mb-4 grid gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_200px]">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by event, name or email..."
          className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="">All statuses</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading registrations...</div>
      ) : filteredRows.length === 0 ? (
        <p className="text-gray-500">No registrations found.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Education</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">LinkedIn</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registered</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRows.map((row) => (
                <tr key={`${row.event.id}-${row.registration.id}`}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <Link
                      to={`/admin/events/${row.event.id}/attendees`}
                      className="text-blue-600 hover:underline"
                    >
                      {row.event.name}
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {row.registration.user?.firstName || row.registration.user?.email || 'Unknown user'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {row.registration.user?.email || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full
                      ${row.registration.status === 'APPROVED' ? 'bg-green-100 text-green-800' : ''}
                      ${row.registration.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : ''}
                      ${row.registration.status === 'REJECTED' ? 'bg-red-100 text-red-800' : ''}
                    `}>
                      {row.registration.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {row.registration.education_level || '—'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {row.registration.linkedin_profile ? (
                      <a
                        href={row.registration.linkedin_profile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline"
                      >
                        View profile
                      </a>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {row.registration.registered_at
                      ? new Date(row.registration.registered_at).toLocaleDateString()
                      : '—'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {row.registration.status === 'PENDING' ? (
                      <button
                        onClick={() => handleApprove(row.registration.id)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs"
                      >
                        Approve
                      </button>
                    ) : (
                      <span className="text-gray-400 text-xs">✓ Done</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
