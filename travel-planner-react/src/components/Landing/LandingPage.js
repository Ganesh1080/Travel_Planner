import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Landing.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section text-white text-center py-5" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 text-lg-start">
              <h1 className="display-3 fw-bold mb-4">
                <i className="bi bi-airplane-fill me-3"></i>
                Plan Your Perfect Trip
              </h1>
              <p className="lead mb-4">
                Organize your travel plans, create checklists, and collaborate with friends. 
                Make your next adventure unforgettable!
              </p>
              <div className="d-grid gap-2 d-md-flex">
                <Link to="/signup" className="btn btn-light btn-lg px-4 me-md-2">
                  <i className="bi bi-rocket-takeoff me-2"></i>
                  Start Planning
                </Link>
                <Link to="/login" className="btn btn-outline-light btn-lg px-4">
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Login
                </Link>
              </div>
            </div>
            <div className="col-lg-6 mt-5 mt-lg-0">
              <div className="hero-image">
                <i className="bi bi-map display-1"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Why Choose Travel Planner?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="card-body">
                  <i className="bi bi-calendar-check display-4 text-primary mb-3"></i>
                  <h5 className="card-title fw-bold">Trip Management</h5>
                  <p className="card-text">
                    Create and manage all your trips in one place. Add destinations, dates, and activities effortlessly.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="card-body">
                  <i className="bi bi-list-check display-4 text-success mb-3"></i>
                  <h5 className="card-title fw-bold">Smart Checklists</h5>
                  <p className="card-text">
                    Never forget anything! Create custom checklists and track your preparation progress.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="card-body">
                  <i className="bi bi-people display-4 text-info mb-3"></i>
                  <h5 className="card-title fw-bold">Collaboration</h5>
                  <p className="card-text">
                    Invite friends and family to collaborate on trip planning and share the excitement!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">What Travelers Say</h2>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-fill text-warning"></i>
                  </div>
                  <p className="card-text">
                    "This app made planning our European vacation so much easier! 
                    The checklist feature ensured we didn't forget anything."
                  </p>
                  <p className="fw-bold mb-0">- Sarah Johnson</p>
                  <small className="text-muted">Traveled to Paris & Rome</small>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-fill text-warning"></i>
                  </div>
                  <p className="card-text">
                    "Great for group trips! We could all collaborate and stay organized. 
                    Highly recommend for anyone planning adventures."
                  </p>
                  <p className="fw-bold mb-0">- Michael Chen</p>
                  <small className="text-muted">Traveled to Tokyo & Kyoto</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 text-white text-center" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div className="container">
          <h2 className="mb-4 fw-bold">Ready to Start Your Journey?</h2>
          <p className="lead mb-4">Join thousands of travelers who trust Travel Planner</p>
          <Link to="/signup" className="btn btn-light btn-lg px-5">
            <i className="bi bi-rocket-takeoff me-2"></i>
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-4">
        <div className="container">
          <p className="mb-0">© 2025 Travel Planner. All rights reserved.</p>
          <p className="mb-0">
            <i className="bi bi-airplane-fill me-2"></i>
            Making travel planning easy and fun!
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
