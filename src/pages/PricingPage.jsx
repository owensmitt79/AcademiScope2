import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import MilestoneBox from '../components/MilestoneBox';

export default function PricingPage() {
  return (
    <main>
      <PageHeader title="Transparent Pricing" subtitle="No hidden fees. Hourly and fixed packages. 50% upfront, 50% on delivery." />
      <section className="section">
        <div className="container">
          <div className="pricing-grid">
            <article className="pricing-card">
              <h3>Methodology Consult</h3>
              <div className="price">$95 <span>/ hour</span></div>
              <p>Study design review, sampling feedback, IRB considerations</p>
              <ul className="pricing-features">
                <li>60-minute video or written consult</li>
                <li>Written summary of recommendations</li>
                <li>Ideal for proposal or pre-data stage</li>
                <li>Minimum 1 hour booking</li>
              </ul>
              <Link to={{ pathname: '/students', hash: '#intake' }} className="btn btn-navy">Book Consult</Link>
            </article>
            <article className="pricing-card featured">
              <h3>Full Statistical Analysis</h3>
              <div className="price">$450 <span>fixed</span></div>
              <p>Basic regression or ANOVA package</p>
              <ul className="pricing-features">
                <li>Data cleaning & assumption checks</li>
                <li>Output tables (APA-ready)</li>
                <li>Plain-English interpretation guide</li>
                <li>Reproducible R/SPSS syntax included</li>
                <li>24-hour turnaround (basic models)</li>
              </ul>
              <Link to={{ pathname: '/students', hash: '#intake' }} className="btn btn-navy">Request Analysis</Link>
            </article>
            <article className="pricing-card">
              <h3>Literature Summary Package</h3>
              <div className="price">$380 <span>fixed</span></div>
              <p>20 peer-reviewed paper summaries</p>
              <ul className="pricing-features">
                <li>Structured summary template per source</li>
                <li>Excel synthesis matrix included</li>
                <li>For your synthesis—not submission text</li>
                <li>5–7 business day delivery</li>
              </ul>
              <Link to="/students" className="btn btn-secondary">Learn More</Link>
            </article>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <h2 className="text-center mb-2">Additional Services</h2>
          <div className="cards-grid cards-grid--3">
            {[
              ['Editing & Formatting', '$0.04/word', 'citation and style editing on your draft'],
              ['Software Tutoring', '$85/hour', 'SPSS, R, Python, NVivo, Excel'],
              ['Thesis Statistics (Full)', 'From $1,200', 'multi-chapter analysis, 5-day turnaround'],
              ['Grant Proposal Support', 'From $2,500', 'faculty NIH/NSF coaching package'],
              ['Survey Design', 'From $800', 'instrument development & pilot review'],
              ['PhD Coaching (Monthly)', '$600/month', 'methodology & analysis office hours'],
            ].map(([t, p, d]) => (
              <article key={t} className="card">
                <h3>{t}</h3>
                <p><strong>{p}</strong> — {d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container text-center">
          <h2>Billing Milestones</h2>
          <MilestoneBox />
          <p style={{ color: 'var(--gray-500)' }}>
            Custom quotes provided within 24 hours. See <Link to="/refund">Refund Policy</Link> for terms.
          </p>
        </div>
      </section>
    </main>
  );
}
