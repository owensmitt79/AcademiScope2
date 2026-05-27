import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Forum from '../components/Forum';

const handleDownload = (name) => (e) => {
  e.preventDefault();
  alert(`Downloading: ${name}...`);
};

export default function ResourcesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#forum') {
      document.getElementById('forum')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <main>
      <PageHeader title="Resources & Blog" subtitle="Free guides, tutorials, and templates to strengthen your research skills." />
      <section className="section">
        <div className="container">
          <h2>Free Guides</h2>
          <div className="cards-grid cards-grid--3 mt-2">
            {[
              ['How to Choose a Statistical Test in 5 Minutes', 'Decision tree for variable types, groups, and research questions.', 'stat-test-guide.pdf'],
              ['PRISMA Checklist for Systematic Reviews', 'Step-by-step checklist aligned with PRISMA 2020 reporting standards.', 'prisma-checklist.pdf'],
              ['10 Qualitative Coding Mistakes', 'Common pitfalls in thematic analysis and how to avoid them.', 'qualitative-mistakes.pdf'],
            ].map(([t, d, f]) => (
              <article key={t} className="card resource-card">
                <h3>{t}</h3>
                <p>{d}</p>
                <a href="#" className="download-link" onClick={handleDownload(f)}>📥 Download PDF</a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <h2>Video Tutorials</h2>
          <p className="form-hint mb-2">Placeholder embeds for Loom-style walkthroughs</p>
          <div className="cards-grid cards-grid--3">
            {[
              ['▶ NVivo: Setting Up Your Project (12 min)', 'NVivo Basics'],
              ['▶ Excel: Data Cleaning Workflow (18 min)', 'Data Cleaning in Excel'],
              ['▶ Understanding p-Values (8 min)', 'Interpreting p-Values'],
            ].map(([v, t]) => (
              <article key={t} className="card">
                <div className="video-placeholder">{v}</div>
                <h3>{t}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2>Template Downloads</h2>
          <div className="cards-grid cards-grid--3 mt-2">
            {[
              ['Literature Review Matrix', 'Excel template for tracking themes, methods, and gaps.', 'literature-review-matrix.xlsx'],
              ['Research Consent Form Template', 'Editable DOCX with standard ethical sections—review with your IRB.', 'consent-form-template.docx'],
              ['Survey Question Bank', 'Validated Likert items for common constructs.', 'survey-question-bank.pdf'],
            ].map(([t, d, f]) => (
              <article key={t} className="card resource-card">
                <h3>{t}</h3>
                <p>{d}</p>
                <a href="#" className="download-link" onClick={handleDownload(f)}>📥 Download</a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <h2>Professor Toolkit</h2>
          <div className="cards-grid cards-grid--3 mt-2">
            {[
              ['Sample Grant Budget', 'NIH-style modular budget spreadsheet with justification notes.', 'grant-budget-template.xlsx'],
              ['Peer Review Checklist', 'Internal lab checklist before journal submission.', 'peer-review-checklist.pdf'],
              ['Syllabus Statement: AI & Editing Services', 'Sample language for permitted vs. prohibited external support.', 'syllabus-integrity-statement.docx'],
            ].map(([t, d, f]) => (
              <article key={t} className="card resource-card">
                <h3>{t}</h3>
                <p>{d}</p>
                <a href="#" className="download-link" onClick={handleDownload(f)}>📥 Download</a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="forum">
        <div className="container">
          <div className="section-title">
            <h2>Anonymous Q&amp;A Forum</h2>
            <p>Post research methodology questions without revealing your identity.</p>
          </div>
          <Forum />
        </div>
      </section>
    </main>
  );
}
