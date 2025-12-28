import { FaShieldAlt, FaLock, FaUserShield, FaFileContract, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  const sections = [
    {
      id: '01',
      icon: <FaShieldAlt />,
      title: 'Introduction',
      content: 'GoTo Law Group, LLC is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website, engage with our services, or otherwise interact with us.'
    },
    {
      id: '02',
      icon: <FaFileContract />,
      title: 'Information We Collect',
      items: [
        {
          subtitle: 'Personal Information',
          text: 'This may include your name, contact details, and any other information you provide when you consult with us or use our services.'
        },
        {
          subtitle: 'Usage Data',
          text: 'Information about how you use our website, such as browser types, and pages visited.'
        },
        {
          subtitle: 'Cookies and Tracking Technologies',
          text: 'We use cookies to enhance user experience. You can adjust your browser settings to refuse cookies, but this may affect your ability to use certain features of our website.'
        }
      ]
    },
    {
      id: '03',
      icon: <FaCheckCircle />,
      title: 'How We Use Your Information',
      items: [
        {
          subtitle: 'To Provide Services',
          text: 'We use your information to provide, manage, and improve our services.'
        },
        {
          subtitle: 'To Communicate',
          text: 'We may use your information to communicate with you.'
        },
        {
          subtitle: 'To Improve Our Services',
          text: 'We use aggregated data to analyse and improve our services.'
        }
      ]
    },
    {
      id: '04',
      icon: <FaUserShield />,
      title: 'How We Share Your Information',
      items: [
        {
          subtitle: 'With Your Consent',
          text: 'We may share your information with third parties if you have provided consent.'
        },
        {
          subtitle: 'With Service Providers',
          text: 'We do not disclose your information to any third-party service providers. SMS opt-in and phone numbers collected for SMS purposes will not be shared with third parties or affiliates for marketing purposes.'
        },
        {
          subtitle: 'Legal Requirements',
          text: 'We may disclose your information if required to do so by law or in response to valid legal processes.'
        }
      ]
    },
    {
      id: '05',
      icon: <FaLock />,
      title: 'Security of Your Information',
      content: 'We implement appropriate technical and organisational measures to protect your information from unauthorised access, use, or disclosure. Despite our efforts, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security.'
    },
    {
      id: '06',
      icon: <FaCheckCircle />,
      title: 'Your Rights',
      items: [
        {
          subtitle: 'Access and Correction',
          text: 'You have the right to access and correct your personal information held by us.'
        },
        {
          subtitle: 'Data Deletion',
          text: 'You may request the deletion of your personal information, subject to legal or contractual obligations.'
        },
        {
          subtitle: 'Opt-Out',
          text: 'You may opt-out of receiving marketing communications from us at any time.'
        }
      ]
    },
    {
      id: '07',
      icon: <FaExclamationTriangle />,
      title: 'Third-Party Links',
      content: 'Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those websites. We encourage you to review their privacy policies before providing any personal information.'
    },
    {
      id: '08',
      icon: <FaFileContract />,
      title: 'Changes to This Policy',
      content: 'We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on our website with an updated effective date.'
    }
  ];

  return (
    <>
      <section className="privacy-policy" id="privacy">
        <div className="container">
          {/* Header */}
          <div className="privacy-header">
            <div className="header-icon">
              <FaShieldAlt />
            </div>
            <h1 className="privacy-title">Our Privacy Policy</h1>
            <p className="privacy-date">Effective Date: <span>01-10-2025</span></p>
          </div>

          {/* Policy Sections */}
          <div className="policy-content">
            {sections.map((section, index) => (
              <div key={index} className="policy-section">
                {/* Section Header */}
                <div className="section-header">
                  <div className="section-number">{section.id}</div>
                  <div className="section-icon">{section.icon}</div>
                  <h2 className="section-title">{section.title}</h2>
                </div>

                {/* Section Content */}
                <div className="section-body">
                  {section.content && (
                    <p className="section-text">{section.content}</p>
                  )}

                  {section.items && (
                    <div className="section-items">
                      {section.items.map((item, idx) => (
                        <div key={idx} className="policy-item">
                          <h4 className="item-subtitle">{item.subtitle}</h4>
                          <p className="item-text">{item.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Footer Note */}
          <div className="privacy-footer">
            <FaShieldAlt className="footer-icon" />
            <p className="footer-text">
              If you have any questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:info@gotolawgroup.com">info@gotolawgroup.com</a>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="page-footer">
        <div className="container">
          <div className="footer-content">
            <p className="footer-copyright">
              © 2025 Goto Law Group, LLC — All Rights Reserved.
            </p>
            <div className="footer-links">
              <a href="/privacy-policy" className="footer-link">Privacy Policy</a>
              <span className="footer-divider">|</span>
              <a href="/terms-conditions" className="footer-link">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default PrivacyPolicy;
