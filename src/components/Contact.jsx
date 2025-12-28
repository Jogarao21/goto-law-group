import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaClock } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      label: 'LOCATION',
      title: 'Visit Us At',
      content: [
        'Goto Law Group, LLC',
        '854 Laura Jean Court',
        'Buford, GA 30518, USA'
      ]
    },
    {
      icon: <FaPhone />,
      label: '24*7 SERVICE',
      title: 'Call Us On',
      content: [
        'Tel: (Add phone number)',
        'Mob: (Add mobile number)'
      ],
      link: 'tel:+1234567890'
    },
    {
      icon: <FaEnvelope />,
      label: 'DROP A LINE',
      title: 'Mail Address',
      content: [
        'info@gotolawgroup.com'
      ],
      link: 'mailto:info@gotolawgroup.com'
    },
    {
      icon: <FaClock />,
      label: 'OFFICE HOURS',
      title: 'Opening Time',
      content: [
        'Mon - Fri: 8am - 8pm',
        'Saturday: 8am - 8pm',
        'Sunday: Closed'
      ]
    }
  ];

  return (
    <section className="contact" id="contact">
      <div className="container">
        {/* Section Header */}
        <div className="contact-header">
          <span className="header-badge">CONTACT INFO</span>
          <h2 className="contact-title">
            <span className="title-highlight">Contact</span> & Get in Touch
          </h2>
          <p className="contact-subtitle">
            We welcome your questions, consultations, and inquiries. Our team is available 
            to support your legal needs throughout Georgia.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="contact-cards">
          {contactInfo.map((item, index) => (
            <div key={index} className="contact-card">
              <div className="card-icon">
                {item.icon}
              </div>
              <div className="card-label">{item.label}</div>
              <h3 className="card-title">{item.title}</h3>
              <div className="card-content">
                {item.content.map((line, idx) => (
                  item.link && idx === 0 ? (
                    <a key={idx} href={item.link} className="card-link">
                      {line}
                    </a>
                  ) : (
                    <p key={idx} className="card-text">{line}</p>
                  )
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
