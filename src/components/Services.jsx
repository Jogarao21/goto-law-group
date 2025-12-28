import './Services.css';

const Services = () => {
  const services = [
    {
      number: '01',
      title: 'Title Services',
      description: 'Comprehensive title search, examination, and attorney opinions to ensure clear property ownership.',
      features: [
        'Comprehensive title search & examination',
        'Attorney title opinions',
        'Lien & judgment identification',
        'Title issue resolution'
      ]
    },
    {
      number: '02',
      title: 'Real Estate Closings',
      description: 'Professional coordination and legal counsel through every stage of the closing process.',
      features: [
        'Document preparation & review',
        'Closing coordination with all parties',
        'Settlement management',
        'Post-closing support'
      ]
    },
    {
      number: '03',
      title: 'Refinance & HELOC',
      description: 'Expert support for refinancing and home equity line of credit transactions.',
      features: [
        'Refinance documentation',
        'HELOC application support',
        'Rate analysis & guidance',
        'Streamlined approval process'
      ]
    },
    {
      number: '04',
      title: 'Transaction Support',
      description: 'Tailored solutions for buying, selling, and complex real estate matters in Georgia.',
      features: [
        'Purchase agreement review',
        'Contract negotiation',
        'Due diligence support',
        'Legal compliance guidance'
      ]
    }
  ];

  return (
    <section className="services" id="services">
      <div className="services-background">
        <div className="bg-pattern"></div>
      </div>

      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">What We Offer</span>
          <h2 className="section-title">Our Legal Services</h2>
          <p className="section-subtitle">
            Comprehensive real estate legal solutions designed to protect your investments 
            and ensure seamless transactions across Georgia.
          </p>
        </div>

        {/* Services List - Unique Alternating Layout */}
        <div className="services-list">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`service-item ${index % 2 === 0 ? 'service-left' : 'service-right'}`}
            >
              {/* Service Number */}
              <div className="service-header">
                <div className="service-number">{service.number}</div>
              </div>

              {/* Service Content */}
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                
                {/* Feature List */}
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="feature-dot"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Decorative Line */}
              <div className="service-line"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;