import PageHeader from '../components/PageHeader';

const cases = [
  { tag: 'Graduate Student · Python', title: 'Survey Data Cleaning at Scale', text: 'Helped a graduate student in education clean and code 5,000 open-ended survey responses in Python. Deliverables included a reproducible cleaning script, codebook, and a 90-minute tutoring session so the student could explain every step to their committee.' },
  { tag: 'Professor · Public Health', title: 'Regression Analysis for NIH-Style Reporting', text: 'Assisted a professor with multivariable logistic regression for a public health study. Provided STROBE-aligned tables, forest plots, and an interpretation memo—the PI authored all manuscript text independently.' },
  { tag: 'Undergraduate · APA Formatting', title: 'Citation & Structure Editing', text: 'Edited a student-authored 28-page literature synthesis for APA 7th edition compliance. Tracked changes only; no new substantive content added. Originality report shared with client.' },
  { tag: 'Faculty · NSF', title: 'Grant Methods Consultation', text: 'Three-session methodology consult for an NSF proposal: power analysis, survey validation plan, and missing-data strategy. Consultant listed in acknowledgment; no ghostwriting of proposal narrative.' },
  { tag: 'PhD Candidate · Mixed Methods', title: 'Dissertation Statistics Package', text: 'Five-day turnaround on thesis Chapter 4: repeated-measures ANOVA, assumption testing, and APA tables. Student attended two tutoring sessions and wrote the results chapter without consultant authorship.' },
  { tag: 'Lab · Literature Synthesis', title: 'Professor Cohort — 24 Paper Summaries', text: 'A faculty member referred four graduate students; the lab received a complimentary literature matrix package. Summaries supported student synthesis; no submission-ready review text provided.' },
];

export default function PortfolioPage() {
  return (
    <main>
      <PageHeader title="Case Studies" subtitle="Anonymized examples of ethical research support—client identities protected." />
      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          {cases.map((c) => (
            <article key={c.title} className="case-study">
              <span className="tag">{c.tag}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
