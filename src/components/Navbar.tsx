import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (['/', '/login', '/register'].includes(location.pathname)) {
    return null;
  }

  return (
    <nav className="bg-violet-700 shadow-lg px-4 py-4">
      <div className="container mx-auto flex items-center justify-between">

        <Link
          to="/"
          className="logo-font text-3xl font-extrabold text-white tracking-wide"
        >
          DiGit
        </Link>

        <div className="flex items-center gap-5 text-white">

          {user ? (
            <>
              <Link
                to="/events"
                className="transition hover:text-violet-200"
              >
                Events
              </Link>

              {user?.role !== 'ADMIN' && (
                <Link
                  to="/my-registrations"
                  className="transition hover:text-violet-200"
                >
                  My Registrations
                </Link>
              )}

              {user?.role === 'ADMIN' && (
                <>
                  <Link
                    to="/admin/dashboard"
                    className="transition hover:text-violet-200"
                  >
                    Admin
                  </Link>
                  <Link
                    to="/admin/registrations"
                    className="transition hover:text-violet-200"
                  >
                    All Registrations
                  </Link>
                </>
              )}

              <span className="text-sm text-violet-100">
                Welcome, {user.firstName || user.email}
              </span>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Logout
              </button>

            </>
          ) : (
            <>
              <Link
                to="/login"
                className="transition hover:text-violet-200"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-white px-4 py-2 font-semibold text-violet-700 transition hover:bg-violet-100"
              >
                Register
              </Link>
            </>
          )}

        </div>

      </div>
    </nav>
  );
}