import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  Users,
  ShieldCheck,
  Ticket,
  BarChart3,
  Sparkles,
} from "lucide-react";

const backgroundImages = [
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600",
  "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1600",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600",
];

const features = [
  {
    Icon: Calendar,
    title: "Browse Events",
    desc: "Discover upcoming events tailored to your interests with smart search and filters.",
  },
  {
    Icon: Users,
    title: "Network & Connect",
    desc: "Meet professionals, share insights, and grow your career community.",
  },
  {
    Icon: ShieldCheck,
    title: "Admin Control",
    desc: "Full event management: create, approve attendees, and monitor registrations.",
  },
  {
    Icon: Ticket,
    title: "Instant Registration",
    desc: "Sign up for events in seconds with LinkedIn, education, and motivation fields.",
  },
  {
    Icon: BarChart3,
    title: "Track Progress",
    desc: "View your registration history and attendance status in one place.",
  },
  {
    Icon: Sparkles,
    title: "Smart Insights",
    desc: "Get AI-powered recommendations to boost your career growth.",
  },
];

const steps = [
  { step: "01", title: "Create your profile", desc: "Sign up and complete your professional profile." },
  { step: "02", title: "Discover events", desc: "Browse, filter, and find the perfect events for you." },
  { step: "03", title: "Register & Grow", desc: "Submit your registration and track your progress." },
];

export default function Landing() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="landing-page">
      <style>{styles}</style>

      <nav className="landing-nav">
        <Link to="/" className="brand">
          <span className="brand-icon"><Calendar size={18} /></span>
          <span><span>Event</span>Platform</span>
        </Link>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#workflow">Workflow</a>
          <Link to="/login">Sign in</Link>
        </div>

        
      </nav>

      <main>
        <section
          className="hero"
          style={{
            background: `
              linear-gradient(rgba(10, 23, 45, 0.82), rgba(10, 23, 45, 0.9)),
              url(${backgroundImages[currentImageIndex]}) center/cover no-repeat
            `,
            transition: "background 1.2s ease-in-out",
          }}
        >
          <div className="hero-container">
            <div className="hero-copy">
              <div className="eyebrow">Event Management Platform</div>
              <h1>Welcome To Digit Center</h1>
              <p>Manage your career events with precision.</p>
              <div className="hero-actions">
               
                <Link to="/login" className="button secondary">
                  Sign in
                </Link>
              </div>
            </div>

            <div className="hero-image">
              <img 
                src="https://digit-sy.com/_next/image?url=%2Fapi%2Fmedia%2Ffile%2Fcarrer.webp&w=1080&q=75" 
                alt="Digit Center Career" 
              />
            </div>
          </div>
        </section>

        <section id="features" className="section dark">
          <div className="section-header">
            <span>Everything connected</span>
            <h2>Event tools that work as one system</h2>
            <p>Each module feeds the next step of the event workflow.</p>
          </div>

          <div className="feature-grid">
            {features.map(({ Icon, title, desc }) => (
              <article className="feature-card" key={title}>
                <Icon size={32} strokeWidth={1.8} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className="section light">
          <div className="section-header">
            <span>Simple workflow</span>
            <h2>From profile to event in three steps</h2>
            <p>No separate tools, spreadsheets, or manual registration.</p>
          </div>

          <div className="step-grid">
            {steps.map((item) => (
              <article className="step-card" key={item.step}>
                <strong>{item.step}</strong>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cta">
          <h2>Ready to take control of your next event?</h2>
          <p>Use the platform to turn your profile into career opportunities.</p>
          <Link to="/register" className="button primary">
            Create free account <ArrowRight size={16} />
          </Link>
        </section>
      </main>

      <footer className="footer">
        <span className="footer-brand"><Calendar size={18} /> EventPlatform</span>
        <span>© 2026 EventPlatform. All rights reserved.</span>
        <Link to="/login">Sign in</Link>
      </footer>
    </div>
  );
}

const styles = `
  .landing-page {
    min-height: 100vh;
    background: #f7f9fc;
    color: #172033;
    font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  .landing-nav {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    gap: 28px;
    justify-content: space-between;
    padding: 14px 32px;
    background: #14366d;
    border-bottom: 1px solid rgba(212, 175, 55, 0.2);
  }

  .brand,
  .footer-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: #6421a8;
    text-decoration: none;
    font-weight: 800;
  }

  .brand span span {
    color: #aa7add;
  }

  .brand-icon {
    display: inline-grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: #c17575;
    color: #10223f;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 24px;
    flex: 1;
    justify-content: center;
  }

  .nav-links a,
  .footer a {
    color: rgba(255, 255, 255, 0.75);
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;
  }

  .nav-links a:hover,
  .footer a:hover {
    color: #d4af37;
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 46px;
    padding: 0 24px;
    border-radius: 8px;
    text-decoration: none;
    font-weight: 800;
    border: 1px solid transparent;
    white-space: nowrap;
  }

  .button.small {
    min-height: 38px;
    padding: 0 18px;
    font-size: 14px;
  }

  .button.primary {
    background: #d4af37;
    color: #10223f;
    box-shadow: 0 8px 22px rgba(212, 175, 55, 0.26);
  }

  .button.secondary {
    color: #d4af37;
    border-color: rgba(212, 175, 55, 0.5);
    background: rgba(255, 255, 255, 0.04);
  }

  .hero {
    min-height: 620px;
    padding: 76px 32px 88px;
    display: flex;
    align-items: center;
  }

  .hero-container {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 56px;
    align-items: center;
    width: 100%;
  }

  .hero-copy {
    max-width: 620px;
  }

  .hero-image {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .hero-image img {
    width: 100%;
    max-width: 480px;
    border-radius: 16px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(212, 175, 55, 0.2);
    transition: transform 0.3s ease;
  }

  .hero-image img:hover {
    transform: scale(1.02);
  }

  .eyebrow,
  .section-header span {
    display: inline-flex;
    margin-bottom: 16px;
    padding: 6px 12px;
    border-radius: 999px;
    background: rgba(212, 175, 55, 0.14);
    color: #d4af37;
    font-size: 12px;
    font-weight: 800;
    text-transform: uppercase;
  }

  .hero h1 {
    margin: 0 0 20px;
    color: #ffffff;
    font-size: clamp(2.45rem, 7vw, 4.6rem);
    line-height: 1.02;
    letter-spacing: 0;
    max-width: 720px;
  }

  .hero p {
    margin: 0 0 34px;
    color: rgba(255, 255, 255, 0.78);
    font-size: 18px;
    line-height: 1.7;
    max-width: 580px;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }

  .section {
    padding: 86px 32px;
  }

  .section.dark {
    background: #0f1c38;
    color: #ffffff;
  }

  .section.light {
    background: #f7f9fc;
  }

  .section-header {
    max-width: 700px;
    margin: 0 auto 44px;
    text-align: center;
  }

  .section-header h2 {
    margin: 0 0 12px;
    font-size: clamp(2rem, 5vw, 3rem);
    line-height: 1.1;
    letter-spacing: 0;
  }

  .section-header p {
    margin: 0;
    color: #667085;
    line-height: 1.6;
  }

  .dark .section-header p {
    color: rgba(255, 255, 255, 0.62);
  }

  .feature-grid,
  .step-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
    max-width: 1180px;
    margin: 0 auto;
  }

  .feature-card,
  .step-card {
    min-height: 210px;
    padding: 26px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(212, 175, 55, 0.14);
  }

  .feature-card svg {
    color: #d4af37;
    margin-bottom: 16px;
  }

  .feature-card h3,
  .step-card h3 {
    margin: 0 0 10px;
    font-size: 18px;
  }

  .feature-card p,
  .step-card p {
    margin: 0;
    color: rgba(255, 255, 255, 0.62);
    line-height: 1.65;
  }

  .step-card {
    background: #ffffff;
    border-color: #e6eaf0;
  }

  .step-card strong {
    display: block;
    margin-bottom: 18px;
    color: rgba(212, 175, 55, 0.72);
    font-size: 42px;
    line-height: 1;
  }

  .step-card p {
    color: #667085;
  }

  .cta {
    padding: 84px 32px;
    text-align: center;
    background: #10223f;
    color: #ffffff;
  }

  .cta h2 {
    margin: 0 0 12px;
    font-size: clamp(2rem, 5vw, 3rem);
    letter-spacing: 0;
  }

  .cta p {
    margin: 0 auto 28px;
    max-width: 580px;
    color: rgba(255, 255, 255, 0.68);
    line-height: 1.65;
  }

  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    flex-wrap: wrap;
    padding: 28px 32px;
    background: #07101f;
    color: rgba(255, 255, 255, 0.55);
    font-size: 13px;
  }

  @media (max-width: 900px) {
    .landing-nav {
      align-items: flex-start;
      flex-wrap: wrap;
      padding: 14px 18px;
    }

    .nav-links {
      order: 3;
      width: 100%;
      justify-content: flex-start;
      overflow-x: auto;
    }

    .hero {
      padding: 56px 18px 64px;
    }

    .hero-container {
      grid-template-columns: 1fr;
      gap: 32px;
    }

    .hero-copy {
      max-width: 100%;
      text-align: center;
    }

    .hero-actions {
      justify-content: center;
    }

    .hero-image img {
      max-width: 350px;
    }

    .feature-grid,
    .step-grid {
      grid-template-columns: 1fr;
    }

    .section,
    .cta {
      padding-left: 18px;
      padding-right: 18px;
    }
  }
`;