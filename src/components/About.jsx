import { FaGavel, FaUserTie, FaAward, FaHandshake } from 'react-icons/fa';
import './About.css';
import christopherImg from '../assets/Christopher.png';

const About = () => {
  const values = [
    { icon: <FaGavel />, title: 'Precision', description: 'Meticulous attention to detail' },
    { icon: <FaUserTie />, title: 'Expertise', description: 'Deep knowledge in real estate law' },
    { icon: <FaAward />, title: 'Excellence', description: 'Highest legal standards' },
    { icon: <FaHandshake />, title: 'Integrity', description: 'Ethical representation' }
  ];

  return (
    <section className="about" id="about">
      <div className="container">
        {/* Section Header (No Badge) */}
        <div className="about-header">
          <h2 className="about-main-title">About Goto Law Group</h2>
        </div>

        {/* Mission Statement Block */}
        <div className="mission-block">
          <div className="mission-tag">OUR MISSION</div>
          <h3 className="mission-quote">
            "At Goto Law Group, LLC, our priority is to deliver clear, reliable, and personalized 
            legal services that protect your interests and streamline your real estate needs across Georgia."
          </h3>
          <p className="mission-detail">
            We understand how critical precision and compliance are in property and transactional law — 
            and we're committed to excellence in every engagement.
          </p>
        </div>

        {/* About Our Firm - Large Number Style */}
        <div className="firm-section">
          <div className="firm-number">01</div>
          <div className="firm-content">
            <h3 className="firm-title">About Our Firm</h3>
            <div className="title-underline"></div>
            <p className="firm-text">
              Goto Law Group is a Georgia-based law firm dedicated to providing tailor-made 
              legal solutions in real estate law. Our team manages end-to-end real estate 
              transactions including purchase agreements, refinances, HELOCs, REO closings, 
              and title services with meticulous attention to detail.
            </p>
          </div>
        </div>

        {/* Attorney Section - Image Left, Content Right */}
        <div className="attorney-section">
          <div className="attorney-image-wrapper">
            <img src={christopherImg} alt="Christopher Lee, Esq." className="attorney-photo" />
            <div className="image-overlay"></div>
          </div>
          
          <div className="attorney-content">
            <div className="attorney-number">02</div>
            <h3 className="attorney-title">Meet Christopher Lee, Esq.</h3>
            <div className="title-underline"></div>
            <p className="attorney-text">
              Christopher Lee is the Principal Attorney at Goto Law Group. A graduate of 
              New England Law School, he is licensed to practice in Georgia and holds 
              advanced degrees including an M.B.A., B. Comm., and B.C.S. His extensive 
              experience in real estate law ensures every client receives knowledgeable 
              counsel, strategic insight, and ethical representation in compliance with 
              state regulations.
            </p>
          </div>
        </div>

        {/* Core Values - Timeline Style */}
        <div className="values-section">
          <h3 className="values-heading">Our Core Values</h3>
          <div className="values-timeline">
            {values.map((value, index) => (
              <div key={index} className="value-node">
                <div className="node-connector"></div>
                <div className="node-icon">{value.icon}</div>
                <div className="node-content">
                  <h4 className="node-title">{value.title}</h4>
                  <p className="node-desc">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
