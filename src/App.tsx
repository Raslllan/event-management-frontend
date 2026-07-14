import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import MyRegistrations from './pages/MyRegistrations';
import AdminDashboard from './pages/AdminDashboard';
import AdminAttendees from './pages/AdminAttendees';

function App() {
  return (
    <>
      <Routes>
        {/* الصفحة الرئيسية (بدون Navbar) */}
        <Route path="/" element={<Landing />} />
        
        {/* باقي الصفحات (مع Navbar) */}
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <div className="container-fluid p-0">
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/events" element={<Events />} />
                  <Route path="/events/:id" element={<EventDetails />} />
                  <Route path="/my-registrations" element={<MyRegistrations />} />
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  <Route path="/admin/events/:id/attendees" element={<AdminAttendees />} />
                </Routes>
              </div>
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;