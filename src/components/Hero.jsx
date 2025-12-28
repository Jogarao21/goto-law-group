import './Hero.css';
import { FaCheckCircle } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container">
        {/* Main Hero Content - Centered Clean Layout */}
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-badge">Welcome to Goto Law Group, LLC</span>
            <h1 className="hero-title">
              Trusted Legal Solutions for Your Real Estate Needs in Georgia
            </h1>
            <p className="hero-description">
              At Goto Law Group, we provide trusted, client-focused legal solutions 
              across Georgia, with tailored expertise in real estate transactions, 
              title services, and closing support. Our experienced legal team combines 
              in-depth legal knowledge with cutting-edge technology to deliver efficient, 
              accurate, and seamless legal services for buyers, sellers, lenders, and 
              real estate professionals throughout the state.
            </p>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="why-choose-us">
          <h2 className="section-title">Why Choose Goto Law Group</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <FaCheckCircle />
              </div>
              <h3 className="feature-title">Comprehensive Legal Support</h3>
              <p className="feature-description">
                Full-service real estate legal expertise across Georgia
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <FaCheckCircle />
              </div>
              <h3 className="feature-title">Transparent Communication</h3>
              <p className="feature-description">
                Responsive, clear updates throughout your legal process
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <FaCheckCircle />
              </div>
              <h3 className="feature-title">Experienced Attorneys</h3>
              <p className="feature-description">
                Personalized service from seasoned legal professionals
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <FaCheckCircle />
              </div>
              <h3 className="feature-title">Technology-Driven</h3>
              <p className="feature-description">
                Fast, accurate results using cutting-edge legal technology
              </p>
            </div>
          </div>
        </div>

        {/* Trust Banner */}
        <div className="trust-banner">
          <p className="trust-text">
            Start your legal journey with confidence — Goto Law Group is here to 
            guide you every step of the way.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
