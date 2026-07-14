import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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
  organizer?: string;
}

const registrationSchema = z.object({
  linkedinProfile: z.string().url('Invalid LinkedIn URL').optional().or(z.literal('')),
  educationLevel: z.enum(['HIGH_SCHOOL', 'BACHELORS', 'MASTERS', 'PHD', 'OTHER']).optional(),
  motivation: z.string().optional(),
});

type RegistrationForm = z.infer<typeof registrationSchema>;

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
  } = useForm<RegistrationForm>({
    resolver: zodResolver(registrationSchema),
  });



  const fetchEvent = async () => {

    if (!id) return;

    setLoading(true);

    try {

      const data = await api.events.getOne(Number(id));
      setEvent(data);

    } catch (err: any) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  };



  useEffect(() => {
    fetchEvent();
  }, [id]);



  const onSubmit = async (data: RegistrationForm) => {

    if (!id || !event) return;

    setSubmitting(true);

    try {

      await api.registrations.register(Number(id), data);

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


    } catch (err: any) {

      alert('Registration failed: ' + err.message);

    } finally {

      setSubmitting(false);

    }

  };



  if (loading)
    return <div className="py-8 text-center">Loading event details...</div>;


  if (error)
    return <div className="py-8 text-center text-red-500">{error}</div>;


  if (!event)
    return <div className="py-8 text-center">Event not found</div>;



  const isPast = new Date(event.event_date) < new Date();

  const isFull =
    (event.registrationCount || 0) >= event.max_attendees;

  const canRegister =
    !isPast && !isFull && !!user;



 return (
<div className="min-h-screen w-full bg-gray-50">
    <div className="min-h-screen w-full px-6 py-8">

      <div className="mx-auto max-w-3xl">

        <button
          onClick={() => navigate(-1)}
          className="mb-4 text-white hover:underline"
        >
          ← Back
        </button>


        <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

          

        {/* Image */}

        <img
          src={
            event.image ||
            "https://images.unsplash.com/photo-1505373877841-8d25f7d46678"
          }
          alt={event.name}
          className="h-64 w-full object-cover"
        />



        <div className="p-6">


          <span className="rounded-lg bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
            {event.event_type}
          </span>



          <h1 className="mt-4 text-3xl font-bold text-gray-950">
            {event.name}
          </h1>



          <p className="mt-3 text-gray-600">
            {event.description || "No description available"}
          </p>




          <div className="mt-6 grid grid-cols-2 gap-4">


            <div className="rounded-lg bg-gray-100 p-4">
              📅 Date
              <br />
              <b>
                {new Date(event.event_date).toLocaleDateString()}
              </b>
            </div>



            <div className="rounded-lg bg-gray-100 p-4">
              ⏰ Time
              <br />
              <b>
                {new Date(event.event_date).toLocaleTimeString()}
              </b>
            </div>



            <div className="rounded-lg bg-gray-100 p-4">
              📍 Location
              <br />
              <b>
                {event.location || "Online"}
              </b>
            </div>



            <div className="rounded-lg bg-gray-100 p-4">
              👤 Organizer
              <br />
              <b>
                {event.organizer || "Career Compass"}
              </b>
            </div>



            <div className="col-span-2 rounded-lg bg-gray-100 p-4">

              👥 Capacity

              <br />

              <b>
                {event.registrationCount || 0}
                {" / "}
                {event.max_attendees}
              </b>

            </div>


          </div>




          {isPast && (

            <div className="mt-5 rounded-lg bg-red-100 p-3 text-red-700">
              ❌ This event has already passed.
            </div>

          )}



          {isFull && !isPast && (

            <div className="mt-5 rounded-lg bg-orange-100 p-3 text-orange-700">
              ✅ This event is fully booked.
            </div>

          )}




          {canRegister ? (

            <div className="mt-6 border-t pt-5">


              <h2 className="mb-4 text-xl font-semibold">
                Register for this event
              </h2>



              {success && (

                <div className="mb-3 rounded bg-green-100 p-2 text-green-700">
                  ✅ Registration submitted successfully!
                </div>

              )}




              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-3"
              >


                <input
                  {...register('linkedinProfile')}
                  placeholder="LinkedIn Profile URL"
                  className="w-full rounded border p-2"
                />


                {errors.linkedinProfile && (

                  <p className="text-sm text-red-500">
                    {errors.linkedinProfile.message}
                  </p>

                )}




                <select
                  {...register('educationLevel')}
                  className="w-full rounded border p-2"
                >

                  <option value="">
                    Education Level
                  </option>

                  <option value="HIGH_SCHOOL">
                    High School
                  </option>

                  <option value="BACHELORS">
                    Bachelor's
                  </option>

                  <option value="MASTERS">
                    Master's
                  </option>

                  <option value="PHD">
                    PhD
                  </option>

                  <option value="OTHER">
                    Other
                  </option>


                </select>




                <textarea
                  {...register('motivation')}
                  placeholder="Why do you want to attend?"
                  className="w-full rounded border p-2"
                  rows={4}
                />



                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >

                  {submitting
                    ? "Submitting..."
                    : "Submit Registration"}

                </button>


              </form>


            </div>


          ) : (


            !user && (

              <div className="mt-5 rounded bg-gray-100 p-3 text-center">

                Please{" "}

                <a
                  href="/login"
                  className="text-blue-500 underline"
                >
                  login
                </a>

                {" "}to register.

              </div>

            )


          )}



        </div>


      </div>


    </div>
    </div>
        </div>


  );

}