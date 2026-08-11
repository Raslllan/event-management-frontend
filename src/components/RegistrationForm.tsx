import { useForm } from 'react-hook-form';
import type { FieldErrors } from 'react-hook-form';
type RegistrationFormData = {
  linkedinProfile?: string;
  educationLevel?: 'HIGH_SCHOOL' | 'BACHELORS' | 'MASTERS' | 'PHD' | 'OTHER';
  motivation?: string;
};

interface RegistrationFormProps {
  register: UseFormRegister<RegistrationFormData>;
  handleSubmit: any;
  errors: FieldErrors<RegistrationFormData>;
  onSubmit: (data: RegistrationFormData) => void;
  submitting: boolean;
  success: boolean;
  user: any; 
}

export default function RegistrationForm({
  register,
  handleSubmit,
  errors,
  onSubmit,
  submitting,
  success,
  user,
}: RegistrationFormProps) {

  if (!user) {
    return (
      <div className="mt-5 rounded bg-gray-100 p-3 text-center">
        Please <a href="/login" className="text-blue-500 underline">login</a> to register.
      </div>
    );
  }

  return (
    <div className="mt-6 border-t pt-5">
      <h2 className="mb-4 text-xl font-semibold">Register for this event</h2>

      {success && (
        <div className="mb-3 rounded bg-green-100 p-2 text-green-700">
          ✅ Registration submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input
          {...register('linkedinProfile')}
          placeholder="LinkedIn Profile URL"
          className="w-full rounded border p-2"
        />
        {errors.linkedinProfile && (
          <p className="text-sm text-red-500">{errors.linkedinProfile.message}</p>
        )}

        <select {...register('educationLevel')} className="w-full rounded border p-2">
          <option value="">Education Level</option>
          <option value="HIGH_SCHOOL">High School</option>
          <option value="BACHELORS">Bachelor's</option>
          <option value="MASTERS">Master's</option>
          <option value="PHD">PhD</option>
          <option value="OTHER">Other</option>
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
          {submitting ? 'Submitting...' : 'Submit Registration'}
        </button>
      </form>
    </div>
  );
}