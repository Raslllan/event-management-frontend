import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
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

const PAGE_SIZE = 10;

export default function AdminAttendees() {
  const { id } = useParams<{ id: string }>();
  const [attendees, setAttendees] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchAttendees = async () => {
    if (!id) return;
    setLoading(true);
    try {
      // NOTE: this endpoint returns the list under "attendees", not "items"
      // like the other paginated endpoints in this API.
      const data = await api.registrations.getAttendees(Number(id), {
        page,
        limit: PAGE_SIZE,
      });
      setAttendees(data.attendees || []);
      setTotalPages(data.totalPages || 1);
      setTotal(data.total || 0);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load attendees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendees();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, page]);

  const handleApprove = async (registrationId: number) => {
    try {
      await api.registrations.approve(registrationId);
      setAttendees((prev) =>
        prev.map((reg) =>
          reg.id === registrationId ? { ...reg, status: 'APPROVED' } : reg
        )
      );
      toast.success('Registration approved successfully!');
    } catch (err: any) {
      toast.error('Failed to approve: ' + err.message);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Attendees List</h1>
        <Link to="/admin/dashboard" className="text-blue-500 hover:underline">← Back to Dashboard</Link>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading attendees...</div>
      ) : attendees.length === 0 ? (
        <p className="text-gray-500">No registrations yet.</p>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded shadow">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Education</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">LinkedIn</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Motivation</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registered</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {attendees.map((reg) => (
                  <tr key={reg.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {reg.user?.firstName || reg.user?.email || 'Unknown user'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{reg.user?.email || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full
                        ${reg.status === 'APPROVED' ? 'bg-green-100 text-green-800' : ''}
                        ${reg.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : ''}
                        ${reg.status === 'REJECTED' ? 'bg-red-100 text-red-800' : ''}
                      `}>
                        {reg.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {reg.education_level || '—'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {reg.linkedin_profile ? (
                        <a
                          href={reg.linkedin_profile}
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
                    <td className="max-w-xs px-6 py-4 text-sm text-gray-500">
                      {reg.motivation ? (
                        <span className="line-clamp-2" title={reg.motivation}>
                          {reg.motivation}
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {reg.registered_at ? new Date(reg.registered_at).toLocaleDateString() : '—'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {reg.status === 'PENDING' ? (
                        <button onClick={() => handleApprove(reg.id)} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs">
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

          {totalPages > 1 && (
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
        </>
      )}
    </div>
  );
}
