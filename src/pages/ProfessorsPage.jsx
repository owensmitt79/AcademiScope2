import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import IntegrityBanner from '../components/IntegrityBanner';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import FileUpload from '../components/FileUpload';
import { FormField, FormSuccess } from '../components/FormField';
import { useFormSubmit } from '../hooks/useFormSubmit';

function FacultyServiceForm() {
  const { errors, success, submitting, handleSubmit } = useFormSubmit('faculty-service');
  const [form, setForm] = useState({});
  const set = (n, v) => setForm((s) => ({ ...s, [n]: v }));

  const onSubmit = async (e) => {
    const data = {
      ...form,
      nda_requested: !!form.nda_requested,
      faculty_files: form.faculty_files ? Array.from(form.faculty_files).map((f) => f.name).join(', ') : '',
    };
    const ok = await handleSubmit(e, data, [
      { name: 'service', required: true },
      { name: 'institution', required: true },
      { name: 'email', required: true, type: 'email' },
      { name: 'integrity_ack', required: true, type: 'checkbox', message: 'You must confirm institutional permission.' },
    ]);
    if (ok) setForm({});
  };

  return (
    <form onSubmit={onSubmit}>
      <FormField label="Service required" name="service" required error={errors.service}>
        <select value={form.service || ''} onChange={(e) => set('service', e.target.value)}>
          <option value="">Select service</option>
          <option value="grant">Grant proposal support (NIH/NSF)</option>
          <option value="data">Data analysis (cleaning and visualization)</option>
          <option value="survey">Survey and instrument design</option>
          <option value="phd">Dissertation coaching</option>
          <option value="journal">Journal submission preparation</option>
        </select>
      </FormField>
      <FormField label="Institution" name="institution" required error={errors.institution}>
        <input value={form.institution || ''} onChange={(e) => set('institution', e.target.value)} />
      </FormField>
      <FormField label="Email" name="email" required error={errors.email}>
        <input type="email" value={form.email || ''} onChange={(e) => set('email', e.target.value)} />
      </FormField>
      <div className="form-group checkbox-group">
        <input type="checkbox" id="faculty-nda" checked={!!form.nda_requested} onChange={(e) => set('nda_requested', e.target.checked)} />
        <label htmlFor="faculty-nda">Request executed mutual non-disclosure agreement prior to file transfer</label>
      </div>
      <div className="form-group checkbox-group">
        <input type="checkbox" id="faculty-perm" checked={!!form.integrity_ack} onChange={(e) => set('integrity_ack', e.target.checked)} />
        <label htmlFor="faculty-perm">I confirm institutional authorization for external research consulting.</label>
      </div>
      {errors.integrity_ack && <span className="form-error visible">{errors.integrity_ack}</span>}
      <FormField label="Supporting documents (optional)">
        <FileUpload multiple onChange={(files) => set('faculty_files', files)} />
      </FormField>
      <button type="submit" className="btn btn-navy" disabled={submitting}>Submit Inquiry</button>
      <FormSuccess message={success} />
    </form>
  );
}

function FacultyIntakeForm() {
  const { errors, success, submitting, handleSubmit } = useFormSubmit('faculty-intake');
  const [form, setForm] = useState({});
  const set = (n, v) => setForm((s) => ({ ...s, [n]: v }));

  const onSubmit = async (e) => {
    const data = { ...form, nda_requested: !!form.nda_requested };
    const ok = await handleSubmit(e, data, [
      { name: 'project_type', required: true },
      { name: 'stage', required: true },
      { name: 'description', required: true },
      { name: 'email', required: true, type: 'email' },
      { name: 'integrity_ack', required: true, type: 'checkbox', message: 'You must confirm institutional permission.' },
    ]);
    if (ok) setForm({});
  };

  return (
    <form onSubmit={onSubmit}>
      <FormField label="Project classification" name="project_type" required error={errors.project_type}>
        <select value={form.project_type || ''} onChange={(e) => set('project_type', e.target.value)}>
          <option value="">Select classification</option>
          <option value="grant">Grant application</option>
          <option value="publication">Journal publication</option>
          <option value="dissertation">Student dissertation supervision</option>
          <option value="research">Active research study</option>
        </select>
      </FormField>
      <FormField label="Current phase" name="stage" required error={errors.stage}>
        <select value={form.stage || ''} onChange={(e) => set('stage', e.target.value)}>
          <option value="">Select phase</option>
          <option value="idea">Concept and aims</option>
          <option value="collection">Data collection</option>
          <option value="analysis">Analysis</option>
          <option value="writing">Manuscript preparation</option>
        </select>
      </FormField>
      <FormField label="Project description" name="description" required error={errors.description}>
        <textarea rows={4} value={form.description || ''} onChange={(e) => set('description', e.target.value)} />
      </FormField>
      <FormField label="Target completion date" name="deadline">
        <input type="date" value={form.deadline || ''} onChange={(e) => set('deadline', e.target.value)} />
      </FormField>
      <FormField label="Email" name="email" required error={errors.email}>
        <input type="email" value={form.email || ''} onChange={(e) => set('email', e.target.value)} />
      </FormField>
      <div className="form-group checkbox-group">
        <input type="checkbox" id="fi-nda" checked={!!form.nda_requested} onChange={(e) => set('nda_requested', e.target.checked)} />
        <label htmlFor="fi-nda">Request mutual NDA</label>
      </div>
      <div className="form-group checkbox-group">
        <input type="checkbox" id="fi-perm" checked={!!form.integrity_ack} onChange={(e) => set('integrity_ack', e.target.checked)} />
        <label htmlFor="fi-perm">I confirm institutional authorization for external research consulting.</label>
      </div>
      {errors.integrity_ack && <span className="form-error visible">{errors.integrity_ack}</span>}
      <button type="submit" className="btn btn-navy" disabled={submitting}>Submit Intake Form</button>
      <FormSuccess message={success} />
    </form>
  );
}

const facultyServices = [
  { icon: 'clipboard', title: 'Grant Proposal Support', text: 'NIH, NSF, and foundation proposals: budget justification, specific aims review, and methods consultation.' },
  { icon: 'chart', title: 'Full-Service Data Analysis', text: 'Data cleaning, visualization, and modeling with reproducible documentation.' },
  { icon: 'ruler', title: 'Survey & Instrument Design', text: 'Scale development, pilot testing protocols, and psychometric evaluation.' },
  { icon: 'graduation', title: 'Dissertation Coaching', text: 'Methodology and analysis support for advisees, with documented integrity safeguards.' },
  { icon: 'newspaper', title: 'Journal Submission Preparation', text: 'CONSORT, STROBE, and journal-specific formatting; reviewer response coaching.' },
  { icon: 'users', title: 'Student Cohort Program', text: 'Faculty referring three or more students receive a complimentary literature organization package.' },
];

export default function ProfessorsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Faculty Services"
        title="For Professors & Principal Investigators"
        subtitle="Grant development, quantitative analysis, instrument design, and publication support."
      />
      <section className="section" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem', borderBottom: '1px solid var(--gray-200)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--gray-700)', marginBottom: '1rem', fontSize: '1rem' }}>
            New to AcademiScope? Create a dedicated faculty account for priority access and institutional pricing.
          </p>
          <Link
            to="/professors/signup"
            className="btn btn-navy"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            🎓 Create a Faculty Account
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <IntegrityBanner prominent title="Institutional Compliance">
            Clients must hold authorization for external consulting. We provide coaching and analytical
            support—not undisclosed authorship or completion of scholarly work.
          </IntegrityBanner>
          <SectionHeader eyebrow="Portfolio" title="Faculty Service Lines" />
          <div className="cards-grid cards-grid--3">
            {facultyServices.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container two-col">
          <div>
            <h2>Confidentiality & Data Handling</h2>
            <p>Unpublished data and grant materials require appropriate safeguards prior to transmission.</p>
            <ul className="formal-list">
              <li>Mutual non-disclosure agreements available upon request</li>
              <li>Raw data deleted within 90 calendar days of project close</li>
              <li>No sale or licensing of client data to third parties</li>
            </ul>
          </div>
          <div className="form-section">
            <h3>Service Inquiry</h3>
            <FacultyServiceForm />
          </div>
        </div>
      </section>
      <section className="section" id="faculty-intake">
        <div className="container">
          <SectionHeader eyebrow="Intake" title="Faculty Project Intake" align="center" />
          <div className="form-section" style={{ maxWidth: 700, margin: '0 auto' }}>
            <FacultyIntakeForm />
          </div>
        </div>
      </section>
    </main>
  );
}
