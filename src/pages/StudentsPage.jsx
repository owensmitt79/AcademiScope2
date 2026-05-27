import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import StudentTools from '../components/StudentTools';
import FileUpload from '../components/FileUpload';
import { FormField, FormSuccess } from '../components/FormField';
import { useFormSubmit } from '../hooks/useFormSubmit';

function ProjectIntake() {
  const { errors, success, submitting, handleSubmit } = useFormSubmit('project-intake');
  const [form, setForm] = useState({});
  const set = (name, val) => setForm((s) => ({ ...s, [name]: val }));

  const rules = [
    { name: 'project_type', required: true },
    { name: 'stage', required: true },
    { name: 'description', required: true },
    { name: 'email', required: true, type: 'email' },
    { name: 'integrity_ack', required: true, type: 'checkbox', message: 'You must acknowledge our academic integrity policy.' },
  ];

  const onSubmit = async (e) => {
    const data = {
      ...form,
      attachments: form.attachments ? Array.from(form.attachments).map((f) => f.name).join(', ') : '',
    };
    const ok = await handleSubmit(e, data, rules);
    if (ok) setForm({});
  };

  return (
    <div className="form-section" style={{ maxWidth: 700, margin: '0 auto' }}>
      <form onSubmit={onSubmit}>
        <FormField label="Project type" name="project_type" required error={errors.project_type}>
          <select value={form.project_type || ''} onChange={(e) => set('project_type', e.target.value)}>
            <option value="">Select...</option>
            <option value="course">Course assignment</option>
            <option value="thesis">Thesis / dissertation</option>
            <option value="publication">Publication</option>
            <option value="other">Other</option>
          </select>
        </FormField>
        <FormField label="Current stage" name="stage" required error={errors.stage}>
          <select value={form.stage || ''} onChange={(e) => set('stage', e.target.value)}>
            <option value="">Select...</option>
            <option value="idea">Idea / topic selection</option>
            <option value="collection">Data collection</option>
            <option value="analysis">Analysis</option>
            <option value="writing">Writing / editing</option>
          </select>
        </FormField>
        <FormField label="Brief description" name="description" required error={errors.description}>
          <textarea rows={4} value={form.description || ''} onChange={(e) => set('description', e.target.value)} />
        </FormField>
        <FormField label="Attach files (optional)">
          <FileUpload multiple onChange={(files) => set('attachments', files)} hint="Secure upload — encrypted in transit" showEncryption={false} />
        </FormField>
        <FormField label="Email" name="email" required error={errors.email}>
          <input type="email" value={form.email || ''} onChange={(e) => set('email', e.target.value)} />
        </FormField>
        <div className="form-group checkbox-group">
          <input type="checkbox" id="intake-integrity" checked={!!form.integrity_ack} onChange={(e) => set('integrity_ack', e.target.checked)} />
          <label htmlFor="intake-integrity">I have reviewed my institution's academic integrity policy and have permission to use research support services.</label>
        </div>
        {errors.integrity_ack && <span className="form-error visible">{errors.integrity_ack}</span>}
        <button type="submit" className="btn btn-navy" disabled={submitting}>Submit Intake</button>
        <FormSuccess message={success} />
      </form>
    </div>
  );
}

export default function StudentsPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#intake') {
      document.getElementById('intake')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <main>
      <PageHeader
        title="For Students"
        subtitle="Learn with expert support—tutoring, editing, formatting, and data analysis. You remain the author of all submitted work."
      />
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Student Services</h2>
            <p>Tutoring (SPSS, R, Python), editing, and formatting (APA, MLA, Chicago)</p>
          </div>
          <div className="cards-grid cards-grid--3">
            {[
              { title: 'Topic Brainstorming', text: 'Explore viable research questions with a consultant—no pre-written proposals.' },
              { title: 'Literature Review Helper', text: 'Summaries of 20+ papers to help you synthesize—not submission-ready review text.' },
              { title: 'Methodology Checker', text: 'Upload your design; receive feedback on validity, reliability, and ethics.' },
              { title: 'Statistical Analysis', text: 't-tests, ANOVA, regression—output tables plus plain-English explanations.' },
              { title: 'Citation & Formatting', text: 'APA, MLA, Chicago checks on drafts you have written yourself.' },
              { title: 'Software Tutoring', text: 'SPSS, R, Python sessions focused on your dataset and learning goals.' },
            ].map((c) => (
              <article key={c.title} className="card">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <h2 className="text-center mb-2">Interactive Tools</h2>
          <StudentTools />
        </div>
      </section>
      <section className="section" id="intake">
        <div className="container">
          <h2 className="text-center mb-2">Project Intake Form</h2>
          <ProjectIntake />
        </div>
      </section>
    </main>
  );
}
