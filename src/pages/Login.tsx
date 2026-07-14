import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';import { useAuthStore } from '../store/authStore';
import { api } from '../api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const { access_token } = await api.auth.login({ email, password });
      const role: 'ADMIN' | 'USER' = email === 'admin@example.com' ? 'ADMIN' : 'USER';
      const user = {
        email,
        role,
        firstName: email.split('@')[0],
      };

      login(user, access_token);
      navigate('/events');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7f8] px-4 py-8 text-gray-950">
<section className="flex min-h-screen w-full items-center justify-center bg-[#fbfbfc] px-4 py-8">        <div className="grid w-full max-w-5xl overflow-hidden rounded-[26px] border border-gray-300 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.08)] lg:grid-cols-2">
          <div className="flex min-h-[620px] items-center justify-center px-6 py-10 sm:px-12">
            <div className="w-full max-w-[430px]">
              <div className="mb-10 text-center">
                <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#5f2eea] shadow-[0_12px_30px_rgba(95,46,234,0.28)]">
                  <div className="relative h-6 w-6 rounded-full border-2 border-white">
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white" />
                    <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white" />
                  </div>
                </div>
                <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
                <p className="mt-3 text-base text-gray-500">Login to your account</p>
              </div>

              {error && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="m@example.com"
                    className="h-12 w-full rounded-xl border border-gray-300 bg-white px-4 text-sm text-gray-950 outline-none transition placeholder:text-gray-400 focus:border-[#5f2eea] focus:ring-4 focus:ring-[#5f2eea]/10"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-12 w-full rounded-xl border border-gray-300 bg-white px-4 text-sm text-gray-950 outline-none transition placeholder:text-gray-400 focus:border-[#5f2eea] focus:ring-4 focus:ring-[#5f2eea]/10"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="h-12 w-full rounded-lg bg-[#5f2eea] text-sm font-semibold text-white shadow-[0_12px_24px_rgba(95,46,234,0.24)] transition hover:bg-[#4f22d8] focus:outline-none focus:ring-4 focus:ring-[#5f2eea]/20"
                >
                  Log In
                </button>


<Link
  to="/register"
  className="mt-3 flex h-12 w-full items-center justify-center rounded-lg border border-[#5f2eea] text-sm font-semibold text-[#5f2eea] transition hover:bg-[#5f2eea] hover:text-white"
>
  Create an Account
</Link>
                
              </form>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-sm text-gray-500">Or continue with</span>
                <div className="h-px flex-1 bg-gray-200" />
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
  <span className="ml-2 text-gray-700">Account</span>
</button>

             
            </div>
          </div>

          <div className="relative hidden min-h-[620px] overflow-hidden border-l border-gray-200 bg-gradient-to-br from-gray-50 via-white to-gray-100 lg:block">
            <div className="absolute inset-6 rounded-[22px] border border-gray-200 bg-white/70" />

            <div className="absolute left-16 top-28 w-64 -rotate-12 rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_22px_70px_rgba(15,23,42,0.10)]">
              <div className="mb-6 flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-[#5f2eea]" />
                <div>
                  <div className="h-2.5 w-16 rounded-full bg-gray-900" />
                  <div className="mt-1.5 h-2 w-10 rounded-full bg-gray-200" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="rounded-xl bg-gray-50 p-3">
                  <div className="h-2.5 w-20 rounded-full bg-gray-300" />
                  <div className="mt-3 h-2 w-32 rounded-full bg-gray-200" />
                </div>
                <div className="rounded-xl bg-gray-50 p-3">
                  <div className="h-2.5 w-24 rounded-full bg-gray-300" />
                  <div className="mt-3 h-2 w-28 rounded-full bg-gray-200" />
                </div>
                <div className="rounded-xl bg-gray-50 p-3">
                  <div className="h-2.5 w-16 rounded-full bg-gray-300" />
                  <div className="mt-3 h-2 w-36 rounded-full bg-gray-200" />
                </div>
              </div>
            </div>

            <div className="absolute right-8 top-16 w-[360px] rotate-[-18deg] rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_30px_90px_rgba(15,23,42,0.14)]">
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <div className="mb-2 h-3 w-24 rounded-full bg-gray-900" />
                  <div className="h-2.5 w-40 rounded-full bg-gray-200" />
                </div>
                <div className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">Live</div>
              </div>

              <div className="mb-5 rounded-2xl border border-gray-100 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-3 w-28 rounded-full bg-gray-800" />
                    <div className="mt-2 h-2 w-44 rounded-full bg-gray-200" />
                  </div>
                  <div className="h-10 w-10 rounded-full bg-[#5f2eea]/10" />
                </div>
                <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full w-3/4 rounded-full bg-[#5f2eea]" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-gray-100 p-4">
                  <div className="h-2.5 w-16 rounded-full bg-gray-300" />
                  <div className="mt-4 h-5 w-12 rounded-full bg-gray-900" />
                  <div className="mt-3 h-2 w-20 rounded-full bg-green-200" />
                </div>
                <div className="rounded-2xl border border-gray-100 p-4">
                  <div className="h-2.5 w-20 rounded-full bg-gray-300" />
                  <div className="mt-4 h-5 w-14 rounded-full bg-gray-900" />
                  <div className="mt-3 h-2 w-16 rounded-full bg-blue-200" />
                </div>
              </div>
            </div>

            <div className="absolute bottom-16 right-20 w-72 rotate-[-8deg] rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_22px_70px_rgba(15,23,42,0.10)]">
              <div className="mb-4 flex items-center justify-between">
                <div className="h-3 w-28 rounded-full bg-gray-900" />
                <div className="h-7 w-16 rounded-full bg-[#5f2eea]" />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2">
                  <div className="h-2.5 w-24 rounded-full bg-gray-300" />
                  <div className="h-2.5 w-10 rounded-full bg-green-300" />
                </div>
                <div className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2">
                  <div className="h-2.5 w-20 rounded-full bg-gray-300" />
                  <div className="h-2.5 w-12 rounded-full bg-yellow-300" />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 px-6 py-4 text-center text-sm text-gray-500 lg:col-span-2">
            By clicking continue, you agree to our{' '}
            <a href="#" className="text-gray-700 underline underline-offset-2">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-gray-700 underline underline-offset-2">
              Privacy Policy
            </a>
            .
          </div>
        </div>
      </section>
    </main>
  );
}
