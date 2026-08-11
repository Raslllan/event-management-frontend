import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { api } from '../api';
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import toast from 'react-hot-toast';

/**
 * Static preview of what's happening on the platform.
 * If you ever expose a public "upcoming events" endpoint, swap this for
 * api.events.getUpcoming({ limit: 3 }) — the markup below already fits the shape.
 */
const upcoming = [
  {
    time: '09:30',
    day: 'Tue 04 Aug',
    name: 'Breaking into product design',
    host: 'Digit Center',
    type: 'WORKSHOP',
    seats: '12 seats',
  },
  {
    time: '14:00',
    day: 'Thu 06 Aug',
    name: 'Frontend hiring, from the inside',
    host: 'Guest panel',
    type: 'WEBINAR',
    seats: '48 seats',
  },
  {
    time: '10:00',
    day: 'Sat 15 Aug',
    name: 'Careers in data — annual meetup',
    host: 'Digit Center',
    type: 'CONFERENCE',
    seats: 'Waitlist',
  },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.auth.login({ email, password });

      if (!res || !res.access_token) {
        throw new Error('Invalid server response');
      }

      const token = res.access_token;
      const user = res.user || { email };

      const userRole = user.role === 'ADMIN' ? 'ADMIN' : 'USER';

      login(
        {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: userRole,
        },
        token
      );

      toast.success('Welcome back!');
      navigate(userRole === 'ADMIN' ? '/admin/dashboard' : '/events');

    } catch (err: any) {
      const rawMessage = err?.message || '';
      let errorMsg = 'An unexpected error occurred. Please try again later.';
      
      if (rawMessage.includes('401') || /invalid|credential/i.test(rawMessage)) {
        errorMsg = "That email and password don't match. Check for typos, or reset your password.";
      } else if (rawMessage.includes('Failed to fetch') || rawMessage.includes('Network Error')) {
        errorMsg = 'Unable to connect to the server. Please check your internet connection.';
      }
      
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="au">
      <style>{styles}</style>

      {/* ---------------------------------------------------------------- form */}
      <section className="au-panel">
        <div className="au-form-wrap">
          <Link to="/" className="au-brand">
            <span className="au-brand-mark" aria-hidden="true" />
            <span className="au-brand-name">
              Digit<span>Center</span>
            </span>
          </Link>

          <header className="au-head">
            <h1>Sign in</h1>
            <p>Use the email you registered with.</p>
          </header>

          {error && (
            <div className="au-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="au-field">
              <label htmlFor="email">Email</label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="au-input"
                required
              />
            </div>

            <div className="au-field">
              <div className="au-label-row">
                <label htmlFor="password">Password</label>
                <Link to="/forgot-password" className="au-inline-link">
                  Forgot password?
                </Link>
              </div>

              <div className="au-input-shell">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="au-input"
                  required
                />
                <button
                  type="button"
                  className="au-reveal"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <Button type="submit" className="au-submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          <div className="au-divider">
            <span>or</span>
          </div>

          <button type="button" className="au-google" aria-label="Continue with Google">
            <span className="au-g" aria-hidden="true">
              <b>G</b>
              <b>o</b>
              <b>o</b>
              <b>g</b>
              <b>l</b>
              <b>e</b>
            </span>
            <span aria-hidden="true">Continue with Google</span>
          </button>

          <p className="au-switch">
            New to Digit Center? <Link to="/register">Create an account</Link>
          </p>

          <p className="au-legal">
            By signing in you agree to our <a href="#">Terms of Service</a> and{' '}
            <a href="#">Privacy Policy</a>.
          </p>
        </div>
      </section>

      {/* --------------------------------------------------------------- board */}
      <aside className="au-board" aria-label="Upcoming events at Digit Center">
        <div className="au-board-inner">
          <span className="au-eyebrow">Departures board</span>
          <h2>Next up at Digit Center</h2>

          <ul className="au-rows">
            {upcoming.map((item, i) => (
              <li key={item.name} style={{ ['--i' as any]: i }}>
                <div className="au-when">
                  <strong>{item.time}</strong>
                  <span>{item.day}</span>
                </div>

                <div className="au-what">
                  <h3>{item.name}</h3>
                  <p>{item.host}</p>
                </div>

                <div className="au-meta">
                  <span className="au-chip">{item.type}</span>
                  <span className="au-seats">{item.seats}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="au-sweep" aria-hidden="true" />

          <p className="au-board-foot">
            Sign in to register, then track every booking from one place.
          </p>
        </div>
      </aside>
    </div>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap');

.au {
  --ink: #0A172D;
  --night: #0F1C38;
  --gold: #D4AF37;
  --gold-deep: #B8912A;
  --mist: #F5F7FB;
  --line: #E4E8F0;
  --muted: #667085;

  --display: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif;
  --body: Inter, ui-sans-serif, system-ui, sans-serif;
  --mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace;

  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  background: var(--mist);
  color: var(--ink);
  font-family: var(--body);
}

.au *:focus-visible {
  outline: 2px solid var(--gold-deep);
  outline-offset: 2px;
  border-radius: 6px;
}

.au-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 32px;
  background: #ffffff;
}

.au-form-wrap {
  width: 100%;
  max-width: 392px;
}

.au-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 44px;
  text-decoration: none;
}

.au-brand-mark {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 2px solid var(--ink);
  background: linear-gradient(var(--gold), var(--gold)) center / 2px 100% no-repeat, linear-gradient(var(--gold), var(--gold)) center / 100% 2px no-repeat;
}

.au-brand-name {
  font-family: var(--display);
  font-weight: 800;
  font-size: 17px;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.au-brand-name span {
  font-weight: 500;
  color: var(--muted);
}

.au-head h1 {
  margin: 0;
  font-family: var(--display);
  font-size: 38px;
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.05;
}

.au-head p {
  margin: 10px 0 30px;
  font-size: 14px;
  color: var(--muted);
}

.au-error {
  margin-bottom: 22px;
  padding: 12px 14px;
  border-left: 3px solid #C0392B;
  border-radius: 0 8px 8px 0;
  background: #FDF1EF;
  font-size: 13px;
  line-height: 1.5;
  color: #8A2B1F;
}

.au-field { margin-bottom: 18px; }
.au-field label, .au-label-row label {
  display: block;
  margin-bottom: 7px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink);
}

.au-label-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.au-inline-link {
  font-size: 12px;
  font-weight: 500;
  color: var(--muted);
  text-decoration: none;
  border-bottom: 1px solid var(--line);
}
.au-inline-link:hover { color: var(--ink); border-bottom-color: var(--gold); }

.au-input {
  width: 100%;
  height: 46px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #fff;
  font-family: var(--body);
  font-size: 14px;
  color: var(--ink);
  transition: border-color .15s ease, box-shadow .15s ease;
}
.au-input::placeholder { color: #9AA4B8; }
.au-input:focus {
  outline: none;
  border-color: var(--ink);
  box-shadow: 0 0 0 3px rgba(15, 28, 56, 0.08);
}

.au-input-shell { position: relative; }
.au-input-shell .au-input { padding-right: 62px; }

.au-reveal {
  position: absolute;
  top: 50%;
  right: 8px;
  transform: translateY(-50%);
  padding: 6px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.04em;
  color: var(--muted);
  cursor: pointer;
}
.au-reveal:hover { color: var(--ink); background: var(--mist); }

.au-submit {
  width: 100%;
  height: 48px;
  margin-top: 8px;
  border: 0;
  border-radius: 10px;
  background: var(--gold);
  font-family: var(--body);
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
  cursor: pointer;
  transition: background .15s ease, transform .12s ease;
}
.au-submit:hover:not(:disabled) { background: var(--gold-deep); }
.au-submit:active:not(:disabled) { transform: translateY(1px); }
.au-submit:disabled { opacity: .6; cursor: progress; }

.au-divider {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 26px 0;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 11px;
}
.au-divider::before, .au-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--line);
}

.au-google {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  height: 46px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #fff;
  font-family: var(--body);
  font-size: 14px;
  font-weight: 500;
  color: var(--ink);
  cursor: pointer;
}
.au-google:hover { background: var(--mist); }

.au-g { font-family: var(--display); font-weight: 800; font-size: 15px; }
.au-g b:nth-child(1) { color: #4285F4; }
.au-g b:nth-child(2) { color: #EA4335; }
.au-g b:nth-child(3) { color: #FBBC05; }
.au-g b:nth-child(4) { color: #4285F4; }
.au-g b:nth-child(5) { color: #34A853; }
.au-g b:nth-child(6) { color: #EA4335; }

.au-switch {
  margin: 28px 0 0;
  font-size: 14px;
  text-align: center;
  color: var(--muted);
}
.au-switch a {
  font-weight: 600;
  color: var(--ink);
  text-decoration: none;
  border-bottom: 2px solid var(--gold);
}

.au-legal {
  margin: 34px 0 0;
  font-size: 11px;
  line-height: 1.6;
  text-align: center;
  color: #98A2B3;
}
.au-legal a { color: var(--muted); }

.au-board {
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 48px;
  background: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px) 0 0 / 100% 34px, linear-gradient(160deg, var(--night), var(--ink) 60%, #08122A);
  color: #fff;
}

.au-board-inner { position: relative; width: 100%; max-width: 520px; margin: 0 auto; }

.au-eyebrow {
  display: inline-block;
  margin-bottom: 14px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold);
}

.au-board h2 {
  margin: 0 0 30px;
  font-family: var(--display);
  font-size: clamp(26px, 2.4vw, 34px);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.au-rows { margin: 0; padding: 0; list-style: none; border-top: 1px solid rgba(255,255,255,.1); }

.au-rows li {
  display: grid;
  grid-template-columns: 78px 1fr auto;
  gap: 18px;
  align-items: center;
  padding: 18px 0;
  border-bottom: 1px solid rgba(255,255,255,.1);
  opacity: 0;
  animation: au-in .5s cubic-bezier(.2,.7,.3,1) forwards;
  animation-delay: calc(120ms * var(--i) + 100ms);
}

@keyframes au-in {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: none; }
}

.au-when strong {
  display: block;
  font-family: var(--mono);
  font-size: 19px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--gold);
}
.au-when span {
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 0.05em;
  color: rgba(255,255,255,.45);
}

.au-what h3 {
  margin: 0 0 4px;
  font-family: var(--display);
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.015em;
}
.au-what p { margin: 0; font-size: 12.5px; color: rgba(255,255,255,.5); }

.au-meta { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }

.au-chip {
  padding: 3px 9px;
  border: 1px solid rgba(212,175,55,.35);
  border-radius: 999px;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: 0.1em;
  color: var(--gold);
}

.au-seats {
  font-family: var(--mono);
  font-size: 11px;
  color: rgba(255,255,255,.45);
}

.au-sweep {
  height: 1px;
  margin-top: 2px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  background-size: 45% 100%;
  background-repeat: no-repeat;
  animation: au-sweep 5.5s ease-in-out infinite;
}

@keyframes au-sweep {
  0%   { background-position: -50% 0; }
  100% { background-position: 150% 0; }
}

.au-board-foot {
  margin: 26px 0 0;
  max-width: 40ch;
  font-size: 13px;
  line-height: 1.65;
  color: rgba(255,255,255,.55);
}

@media (max-width: 1023px) {
  .au { grid-template-columns: 1fr; }
  .au-board { display: none; }
  .au-panel { padding: 40px 22px 56px; background: var(--mist); }
  .au-form-wrap {
    padding: 34px 24px 30px;
    border: 1px solid var(--line);
    border-top: 3px solid var(--gold);
    border-radius: 16px;
    background: #fff;
  }
  .au-brand { margin-bottom: 32px; }
  .au-head h1 { font-size: 30px; }
}

@media (prefers-reduced-motion: reduce) {
  .au-rows li { opacity: 1; animation: none; }
  .au-sweep { animation: none; }
  .au *, .au *::before, .au *::after { transition-duration: .01ms !important; }
}
`;