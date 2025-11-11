import { useNavigate } from 'react-router-dom';
import './Landing.css';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Header/Navbar */}
      <header className="landing-header">
        <div className="header-container">
          <div className="logo">LinkedIn Clone</div>
          <div className="header-buttons">
            <button onClick={() => navigate('/login')} className="btn-login">
              Sign In
            </button>
            <button onClick={() => navigate('/signup')} className="btn-signup">
              Join Now
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Your Professional Network</h1>
          <p className="hero-subtitle">
            Connect with professionals, share your thoughts, and grow your career
          </p>
          <div className="hero-buttons">
            <button onClick={() => navigate('/signup')} className="btn-primary">
              Get Started - It's Free
            </button>
            <button onClick={() => navigate('/login')} className="btn-secondary">
              Already a Member? Sign In
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="illustration">
            <div className="circle circle-1"></div>
            <div className="circle circle-2"></div>
            <div className="circle circle-3"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why Join Our Network?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Share Your Ideas</h3>
            <p>Create posts and share your professional thoughts with the community</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Connect with Professionals</h3>
            <p>Build your network and engage with posts from other users</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Engage & Interact</h3>
            <p>Like and comment on posts to start meaningful conversations</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👤</div>
            <h3>Your Personal Profile</h3>
            <p>Showcase your posts and build your professional presence</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <h3>1000+</h3>
            <p>Active Users</p>
          </div>
          <div className="stat-item">
            <h3>5000+</h3>
            <p>Posts Shared</p>
          </div>
          <div className="stat-item">
            <h3>10000+</h3>
            <p>Connections Made</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Join thousands of professionals building their network</p>
        <button onClick={() => navigate('/signup')} className="btn-cta">
          Create Your Free Account
        </button>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <p>&copy; 2025 LinkedIn Clone. Built for professional networking.</p>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;