import React from 'react';
import SectionHeader from './SectionHeader';

function BadgeIcon() {
  return (
    <svg width="80" height="100" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ribbon tails */}
      <path d="M20 80 L10 110 L30 100 L50 110 L40 80" fill="#5c7a99" />
      <path d="M80 80 L90 110 L70 100 L50 110 L60 80" fill="#5c7a99" />
      {/* Main badge circle with scalloped edge */}
      <path d="M50 10 C60 5, 75 10, 85 20 C95 30, 90 45, 90 55 C90 65, 95 80, 85 90 C75 100, 60 95, 50 90 C40 95, 25 100, 15 90 C5 80, 10 65, 10 55 C10 45, 5 30, 15 20 C25 10, 40 5, 50 10 Z" fill="#6d8ba6" />
      {/* Inner circle */}
      <circle cx="50" cy="55" r="30" fill="#e2e8f0" />
      {/* Document icon */}
      <path d="M35 35 L55 35 L65 45 L65 75 L35 75 Z" fill="#ffffff" />
      <path d="M55 35 L55 45 L65 45" fill="#cbd5e0" />
      {/* Document lines */}
      <line x1="40" y1="45" x2="50" y2="45" stroke="#a0aec0" strokeWidth="2" />
      <line x1="40" y1="50" x2="60" y2="50" stroke="#a0aec0" strokeWidth="2" />
      <line x1="40" y1="55" x2="60" y2="55" stroke="#a0aec0" strokeWidth="2" />
      {/* Checkmark on document */}
      <path d="M42 65 L48 70 L60 58" stroke="#5c7a99" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Shield overlay */}
      <path d="M55 60 L75 60 L75 75 C75 85, 65 92, 65 92 C65 92, 55 85, 55 75 Z" fill="#6d8ba6" stroke="#ffffff" strokeWidth="2" />
      {/* Checkmark on shield */}
      <path d="M60 75 L63 78 L70 70" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CredentialsSection() {
  const credentials = [
    {
      title: 'TURNITIN-COMPATIBLE WORKFLOW',
      desc: 'Guarantees originality and integrity through rigorous automated screening.'
    },
    {
      title: 'PROFESSIONAL EDITORIAL REVIEW',
      desc: 'Polishes language and structure while adhering strictly to academic guidelines.'
    },
    {
      title: 'CERTIFIED STATISTICIANS',
      desc: 'Ensures all quantitative analysis is robust, reproducible, and accurate.'
    },
    {
      title: 'ORIGINALITY DOCUMENTATION',
      desc: 'Provides certified reports confirming your work\'s authenticity and compliance.'
    }
  ];

  return (
    <section className="section" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Trust & Verification"
          title="Credentials Standards & Verification"
          subtitle="Our strict operational standards protect your academic integrity."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', textAlign: 'center', marginTop: '3rem' }}>
          {credentials.map((cred, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ marginBottom: '1.5rem', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}>
                <BadgeIcon />
              </div>
              <h4 style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {cred.title}
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--gray-700)', lineHeight: '1.5' }}>
                {cred.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
