import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api } from '../api';
import { useAuthStore } from '../store/authStore';
import type { Attendee } from '../typesDefinitions.ts';
import EventInfo from '../components/EventInfo';
import EventStatusAlert from '../components/EventStatusAlert';
import RegistrationForm from '../components/RegistrationForm';
import toast from 'react-hot-toast'; 

const registrationSchema = z.object({
  linkedinProfile: z.string().url('Invalid LinkedIn URL').optional().or(z.literal('')),
  
  educationLevel: z.enum(['HIGH_SCHOOL', 'BACHELORS', 'MASTERS', 'PHD', 'OTHER']).optional().or(z.literal('')),
  motivation: z.string().optional(),
});

type RegistrationFormData = z.infer<typeof registrationSchema>;

export default function EventDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
  });

  const fetchEvent = async () => {
    if (!id) return;
    setLoading(true);
    setError('');
    try {
      const data = await api.events.getOne(Number(id));
      setEvent(data);
    } catch (err: any) {
      const errorMessage = err?.response?.data?.message || err?.message || 'Failed to load event details. Please try again later.';
      setError(errorMessage);
      toast.error(errorMessage); 
      console.error("Error fetching event details:", err); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const onSubmit = async (data: RegistrationFormData) => {
    if (!id || !event) return;

    
    const eventIsPast = new Date(event.event_date) < new Date();
    const eventIsFull = (event.registrationCount || 0) >= event.max_attendees;
    if (eventIsPast || eventIsFull) {
      toast.error('Registration is closed for this event.');
      return;
    }

    setSubmitting(true);
    try {
     
      const payload: {
        linkedinProfile?: string;
        educationLevel?: 'HIGH_SCHOOL' | 'BACHELORS' | 'MASTERS' | 'PHD' | 'OTHER';
        motivation?: string;
      } = {};
      if (data.linkedinProfile) payload.linkedinProfile = data.linkedinProfile;
      if (data.educationLevel) payload.educationLevel = data.educationLevel;
      if (data.motivation) payload.motivation = data.motivation;

      await api.registrations.register(Number(id), payload);
      setSuccess(true);
      reset();
      setEvent((prev) =>
        prev
          ? {
              ...prev,
              registrationCount: (prev.registrationCount || 0) + 1,
            }
          : null
      );
      toast.success('Registration successful! You are now registered.');
    } catch (err: any) {
      const errorMessage = err?.response?.data?.message || err?.message || 'Registration failed due to a server error.';
      toast.error('Registration failed: ' + errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="py-8 text-center">Loading event details...</div>;
  if (error) return <div className="py-8 text-center text-red-500">{error}</div>;
  if (!event) return <div className="py-8 text-center">Event not found</div>;

  const isPast = new Date(event.event_date) < new Date();
  const isFull = (event.registrationCount || 0) >= event.max_attendees;

  return (
    <div className="min-h-screen w-full bg-gray-50">
      <div className="min-h-screen w-full px-6 py-8">
        <div className="mx-auto max-w-3xl">
          <button
            onClick={() => navigate(-1)}
            className="mb-4 text-blue-600 hover:underline"
          >
            ← Back
          </button>

          <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
            <img
              src={
                event.image ||
                'https://images.unsplash.com/photo-1505373877841-8d25f7d46678'
              }
              alt={event.name}
              className="h-64 w-full object-cover"
            />

            <div className="p-6">
              <EventInfo event={event} />
              <EventStatusAlert isPast={isPast} isFull={isFull} />
              <RegistrationForm
                register={register}
                handleSubmit={handleSubmit}
                errors={errors}
                onSubmit={onSubmit}
                submitting={submitting}
                success={success}
                user={user}
                disabled={isPast || isFull}
                disabledReason={
                  isPast
                    ? 'This event has already passed — registration is closed.'
                    : 'This event is fully booked — registration is closed.'
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

