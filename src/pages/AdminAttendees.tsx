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

export default function AdminAttendees() {
  const { id } = useParams<{ id: string }>();
  const [attendees, setAttendees] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  
  // const [error, setError] = useState(''); 

  const fetchAttendees = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const data = await api.registrations.getAttendees(Number(id));
      setAttendees(data.items || []);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load attendees'); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendees();
  }, [id]);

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

  if (loading) return <div className="text-center py-8">Loading attendees...</div>;
  
  // if (error) return <div className="text-red-500 text-center py-8">{error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Attendees List</h1>
        <Link to="/admin/dashboard" className="text-blue-500 hover:underline">← Back to Dashboard</Link>
      </div>

      {attendees.length === 0 ? (
        <p className="text-gray-500">No registrations yet.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Education</th>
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
      )}
    </div>
  );
} 