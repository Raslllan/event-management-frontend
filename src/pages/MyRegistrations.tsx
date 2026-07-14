import { useEffect, useState } from 'react';
import { api } from '../api';

interface AttendedEvent {
  event: {
    id: number;
    name: string;
    description: string;
    event_date: string;
    event_type: string;
    max_attendees: number;
  };
  registrationStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  attendanceStatus: 'PENDING' | 'APPROVED' | 'COMPLETED';
}

export default function MyRegistrations() {
  const [registrations, setRegistrations] = useState<AttendedEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const data = await api.events.getAttended();
      setRegistrations(data.events);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  if (loading) return <div className="text-center py-8">Loading your registrations...</div>;
  if (error) return <div className="text-red-500 text-center py-8">{error}</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Registrations</h1>
      {registrations.length === 0 ? (
        <p className="text-gray-500">You haven't registered for any events yet.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registration Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Attendance Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {registrations.map((reg, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reg.event.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(reg.event.event_date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${reg.registrationStatus === 'APPROVED' ? 'bg-green-100 text-green-800' : ''}
                      ${reg.registrationStatus === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : ''}
                      ${reg.registrationStatus === 'REJECTED' ? 'bg-red-100 text-red-800' : ''}
                    `}>
                      {reg.registrationStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {reg.attendanceStatus}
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