import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Organization"
        title="About AcademiScope"
        subtitle="We strengthen research capability within institutional integrity frameworks."
      />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Our Mission</h2>
            <p>
              AcademiScope was established to provide rigorous, ethical support at the intersection of
              methodology, quantitative analysis, and scholarly communication. We serve students and
              faculty who seek consultation—not substitution—for their academic work.
            </p>
            <p>
              Each engagement is scoped to align with institutional honor codes and funding agency
              requirements. We decline requests that involve producing submittable text on a client's behalf.
            </p>
          </div>

        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <SectionHeader eyebrow="Personnel" title="Consulting Team" subtitle="Terminal degrees and professional certification across disciplines." />
          <div className="cards-grid cards-grid--3">
            <ServiceCard icon="chart" title="PhD-Level Statisticians" text="Biostatistics, psychometrics, econometrics, and epidemiology. Proficiency in SPSS, R, Stata, and SAS." />
            <ServiceCard icon="flask" title="Subject-Matter Experts" text="Public health, education, psychology, business, and allied social sciences." />
            <ServiceCard icon="edit" title="Professional Editors" text="Structural and citation editing for clarity and compliance—never ghostwriting." />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Governance" title="Trust & Compliance" />
          <div className="cards-grid">
            <article className="card card--formal">
              <h3>Originality Standards</h3>
              <p>Editing deliverables include documentation of originality. Guidance materials are prepared individually per client.</p>
            </article>
            <article className="card card--formal">
              <h3>Discipline Matching</h3>
              <p>Consultants hold terminal degrees or equivalent professional experience in the client's field of study.</p>
            </article>
            <article className="card card--formal">
              <h3>Methods Transparency</h3>
              <p>Statistical work includes reproducible syntax and reporting aligned with disciplinary conventions.</p>
            </article>
            <article className="card card--formal">
              <h3>Data Stewardship</h3>
              <p>NDAs available for faculty engagements. Raw data deleted within 90 days. See our <Link to="/privacy">Privacy Policy</Link>.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
