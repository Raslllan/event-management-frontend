import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { api } from '../api';


const MAX_DATE_OF_BIRTH = '2000-12-31';
const MIN_DATE_OF_BIRTH = '1900-01-01';

export default function Register() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<'MALE' | 'FEMALE' | 'OTHER'>('MALE');
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (dateOfBirth && dateOfBirth > MAX_DATE_OF_BIRTH) {
      setError('Date of birth must be on or before December 31, 2000.');
      return;
    }

    try {
      
      const { user } = await api.auth.register({
        firstName,
        lastName,
        email,
        password,
        dateOfBirth,
        gender,
      });
      const rawUser = user as any;

      const loginRes = await api.auth.login({
        email,
        password,
      });

      const userRole = String(rawUser?.role ?? '').toUpperCase() === 'ADMIN' ? 'ADMIN' : 'USER';

      login(
        {
          id: Number(rawUser.id),
          email: rawUser.email,
          firstName: rawUser.firstName ?? rawUser.first_name,
          lastName: rawUser.lastName ?? rawUser.last_name,
          role: userRole,
        },
        loginRes.access_token
      );

      navigate('/events');

    } catch (err: any) {
      setError(err.message || 'Register failed');
    }
  };


  return (
<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#f7ecff] via-[#efe1ff] to-[#e5d4ff] px-4 py-8 text-gray-950">
     <section className="flex min-h-screen w-full items-center justify-center bg-[#fbfbfc] px-4 py-8">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-[26px] border border-gray-300 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.08)] lg:grid-cols-2">


          {/* Register Form */}
          <div className="flex min-h-[620px] items-center justify-center px-6 py-10 sm:px-12">

            <div className="w-full max-w-[430px]">

              <div className="mb-8 text-center">

                <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#5f2eea] shadow-[0_12px_30px_rgba(95,46,234,0.28)]">

                  <div className="relative h-6 w-6 rounded-full border-2 border-white">
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white" />
                    <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white" />
                  </div>

                </div>


                <h1 className="text-3xl font-semibold tracking-tight">
                  Create account
                </h1>

                <p className="mt-3 text-base text-gray-500">
                  Register to your account
                </p>

              </div>



              {error && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}



              <form onSubmit={handleSubmit} className="space-y-4">


                <div className="grid grid-cols-2 gap-3">

                  <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e)=>setFirstName(e.target.value)}
                    className="h-12 rounded-xl border border-gray-300 px-4 text-sm outline-none focus:border-[#5f2eea] focus:ring-4 focus:ring-[#5f2eea]/10"
                    required
                  />

                  <input
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e)=>setLastName(e.target.value)}
                    className="h-12 rounded-xl border border-gray-300 px-4 text-sm outline-none focus:border-[#5f2eea] focus:ring-4 focus:ring-[#5f2eea]/10"
                    required
                  />

                </div>



                <input
                  type="email"
                  placeholder="m@example.com"
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  className="h-12 w-full rounded-xl border border-gray-300 px-4 text-sm outline-none focus:border-[#5f2eea] focus:ring-4 focus:ring-[#5f2eea]/10"
                  required
                />



                <input
                  type="password"
                  placeholder="Create password"
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  className="h-12 w-full rounded-xl border border-gray-300 px-4 text-sm outline-none focus:border-[#5f2eea] focus:ring-4 focus:ring-[#5f2eea]/10"
                  required
                />



                <input
                  type="date"
                  value={dateOfBirth}
                  onChange={(e)=>setDateOfBirth(e.target.value)}
                  min={MIN_DATE_OF_BIRTH}
                  max={MAX_DATE_OF_BIRTH}
                  className="h-12 w-full rounded-xl border border-gray-300 px-4 text-sm outline-none focus:border-[#5f2eea] focus:ring-4 focus:ring-[#5f2eea]/10"
                  required
                />



                <select
                  value={gender}
                  onChange={(e)=>setGender(e.target.value as any)}
                  className="h-12 w-full rounded-xl border border-gray-300 bg-white px-4 text-sm outline-none focus:border-[#5f2eea] focus:ring-4 focus:ring-[#5f2eea]/10"
                >

                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>

                </select>



                <button
                  type="submit"
                  className="h-12 w-full rounded-lg bg-[#5f2eea] text-sm font-semibold text-white shadow-[0_12px_24px_rgba(95,46,234,0.24)] transition hover:bg-[#4f22d8]"
                >
                  Create Account
                </button>


              </form>


              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-gray-200"/>
                <span className="text-sm text-gray-500">
                  Or continue with
                </span>
                <div className="h-px flex-1 bg-gray-200"/>
              </div>

<button
  type="button"
  className="flex h-12 w-full items-center justify-center rounded-xl border border-gray-300 text-xl font-semibold hover:bg-gray-50"
>
  <span className="text-blue-500">G</span>
  <span className="text-red-500">o</span>
  <span className="text-yellow-500">o</span>
  <span className="text-blue-500">g</span>
  <span className="text-green-500">l</span>
  <span className="text-red-500">e</span>

  <span className="ml-2 text-blue-600">Account</span>
</button>

            </div>

          </div>



          <div className="relative hidden min-h-[620px] overflow-hidden border-l border-gray-200 bg-gradient-to-br from-gray-50 via-white to-gray-100 lg:block">

            <div className="absolute inset-6 rounded-[22px] border border-gray-200 bg-white/70" />

            

          </div>



          <div className="border-t border-gray-200 px-6 py-4 text-center text-sm text-gray-500 lg:col-span-2">

            By creating an account, you agree to our{' '}
            <a href="#" className="underline">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="underline">
              Privacy Policy
            </a>.

          </div>


        </div>

      </section>

    </main>
  );
}