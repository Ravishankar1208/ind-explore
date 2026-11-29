import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Compass, MapPin, Sparkles } from 'lucide-react';
import Navbar from '../../components/layout/Navbar.jsx';
import Footer from '../../components/layout/Footer.jsx';
import api from '../../services/api.js';

export default function Home() {
  const [apiStatus, setApiStatus] = useState({ state: 'checking', message: 'Checking API connection' });

  useEffect(() => {
    let active = true;

    api.get('/health')
      .then(({ data }) => {
        if (!active) return;
        const connected = data.database?.status === 'connected';
        setApiStatus({
          state: connected ? 'connected' : 'degraded',
          message: connected ? 'API and database are connected' : 'API is running; database is not connected',
        });
      })
      .catch((error) => {
        if (!active) return;
        const databaseUnavailable = error.response?.data?.database?.status === 'disconnected';
        setApiStatus({
          state: databaseUnavailable ? 'degraded' : 'offline',
          message: databaseUnavailable
            ? 'API is running; database is not connected'
            : 'API could not be reached',
        });
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <section aria-labelledby="hero-title" className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles size={15} aria-hidden="true" /> YOUR INDIA, YOUR WAY</p>
            <h1 id="hero-title">A whole country<br />of <span>stories to find.</span></h1>
            <p className="hero-description">
              From quiet hill towns to vibrant city streets, start planning the journey that feels like yours.
            </p>
            <a className="primary-button" href="#discover">
              Explore India <ArrowRight size={17} aria-hidden="true" />
            </a>
            <div className="hero-meta">
              <span className="meta-icon"><MapPin size={16} aria-hidden="true" /></span>
              <span>One country. Countless ways to wander.</span>
            </div>
          </div>
          <div aria-label="Abstract illustration of a winding travel route" className="hero-art" role="img">
            <div className="art-sun" />
            <div className="art-hill art-hill-back" />
            <div className="art-hill art-hill-front" />
            <div className="art-path" />
            <div className="art-pin"><MapPin size={23} aria-hidden="true" /></div>
            <div className="art-caption"><Compass size={16} aria-hidden="true" /> Find your next somewhere</div>
          </div>
        </section>

        <section aria-labelledby="discover-title" className="discover-section" id="discover">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A GOOD PLACE TO BEGIN</p>
              <h2 id="discover-title">Your next journey starts here.</h2>
            </div>
            <span className="coming-soon"><span /> Destination guides coming soon</span>
          </div>
          <div className="starter-card" id="about">
            <div className="starter-icon"><Compass size={22} aria-hidden="true" /></div>
            <div>
              <h3>We’re making room for every kind of explorer.</h3>
              <p>JacExplore is growing into a guide to destinations across India. More ways to discover are on the way.</p>
            </div>
            <ArrowDown className="starter-arrow" size={20} aria-hidden="true" />
          </div>
          <div aria-live="polite" className={`api-status api-status-${apiStatus.state}`}>
            <span className="status-dot" />
            <span>{apiStatus.message}</span>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
