import { useState } from 'react';
import Tabs from './Tabs';
import FileUpload from './FileUpload';
import { FormField, FormSuccess } from './FormField';
import { useFormSubmit } from '../hooks/useFormSubmit';
import { generateResearchQuestions } from '../utils/brainstorm';

function BrainstormTab() {
  const [interests, setInterests] = useState('');
  const [discipline, setDiscipline] = useState('');
  const [email, setEmail] = useState('');
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!interests.trim()) {
      setError('Please describe your research interests.');
      return;
    }
    setError('');
    const qs = generateResearchQuestions(interests.trim(), discipline || 'your field');
    setQuestions(qs);
    setSuccess(
      'Sample research questions generated below. Contact us to refine these with a methodology consultant.'
    );
    console.log('[AcademiScope] Topic brainstorm:', { interests, discipline, questions: qs });
  };

  return (
    <div className="form-section">
      <h3>Topic Brainstorming</h3>
      <p>Enter your interests to receive sample research questions. Refine with a consultant before starting your study.</p>
      <form onSubmit={handleSubmit}>
        <FormField label="Research interests" name="interests" required error={error}>
          <textarea
            rows={4}
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            placeholder="e.g., social media use, adolescent mental health, urban schools"
          />
        </FormField>
        <FormField label="Discipline / field" name="discipline">
          <input
            type="text"
            value={discipline}
            onChange={(e) => setDiscipline(e.target.value)}
            placeholder="e.g., Psychology, Public Health"
          />
        </FormField>
        <FormField label="Email (optional)" name="email">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@university.edu" />
        </FormField>
        <button type="submit" className="btn btn-navy">Generate Sample Questions</button>
        <FormSuccess message={success} />
        {questions.length > 0 && (
          <div className="brainstorm-results visible">
            <strong>Suggested research questions:</strong>
            <ol>
              {questions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ol>
            <p className="form-hint mt-1">These are starting points for discussion—not assignment answers.</p>
          </div>
        )}
      </form>
    </div>
  );
}

function GenericServiceForm({ formName, title, description, children, rules, onBuildData, submitLabel = 'Submit' }) {
  const { errors, success, submitting, handleSubmit } = useFormSubmit(formName);
  const [formState, setFormState] = useState({});

  const set = (name, value) => setFormState((s) => ({ ...s, [name]: value }));

  const onSubmit = async (e) => {
    const data = onBuildData ? onBuildData(formState) : formState;
    const ok = await handleSubmit(e, data, rules);
    if (ok) setFormState({});
  };

  return (
    <div className="form-section">
      <h3>{title}</h3>
      <p>{description}</p>
      <form onSubmit={onSubmit}>
        {typeof children === 'function' ? children({ formState, set, errors }) : children}
        <button type="submit" className="btn btn-navy" disabled={submitting}>
          {submitting ? 'Submitting…' : submitLabel}
        </button>
        <FormSuccess message={success} />
      </form>
    </div>
  );
}

export default function StudentTools() {
  const integrityRule = {
    name: 'integrity_ack',
    required: true,
    type: 'checkbox',
    message: 'You must acknowledge our academic integrity policy.',
  };

  const tabs = [
    {
      id: 'brainstorm',
      label: 'Topic Brainstorm',
      content: <BrainstormTab />,
    },
    {
      id: 'literature',
      label: 'Literature Review',
      content: (
        <GenericServiceForm
          formName="literature-review"
          submitLabel="Request Quote"
          title="Literature Review Helper"
          description="Request organized summaries of 20+ peer-reviewed sources. We provide synthesis support, not submission-ready review chapters."
          rules={[
            { name: 'topic', required: true },
            { name: 'paper_count', required: true },
            { name: 'email', required: true, type: 'email' },
            integrityRule,
          ]}
        >
          {({ formState, set, errors }) => (
            <>
              <FormField label="Research topic" name="topic" required error={errors.topic}>
                <input value={formState.topic || ''} onChange={(e) => set('topic', e.target.value)} />
              </FormField>
              <FormField label="Number of papers (minimum 20)" name="paper_count" required error={errors.paper_count}>
                <input type="number" min={20} defaultValue={20} value={formState.paper_count ?? 20} onChange={(e) => set('paper_count', e.target.value)} />
              </FormField>
              <FormField label="Keywords / databases" name="keywords">
                <textarea rows={2} value={formState.keywords || ''} onChange={(e) => set('keywords', e.target.value)} placeholder="PubMed, PsycINFO, key terms" />
              </FormField>
              <FormField label="Email" name="email" required error={errors.email}>
                <input type="email" value={formState.email || ''} onChange={(e) => set('email', e.target.value)} />
              </FormField>
              <div className="form-group checkbox-group">
                <input type="checkbox" id="lit-integrity" checked={!!formState.integrity_ack} onChange={(e) => set('integrity_ack', e.target.checked)} />
                <label htmlFor="lit-integrity">I understand summaries are for my learning and synthesis only—not for direct submission.</label>
              </div>
              {errors.integrity_ack && <span className="form-error visible">{errors.integrity_ack}</span>}
            </>
          )}
        </GenericServiceForm>
      ),
    },
    {
      id: 'methodology',
      label: 'Methodology',
      content: (
        <GenericServiceForm
          formName="methodology-checker"
          submitLabel="Submit for Review"
          title="Methodology Checker"
          description="Upload your study design document for expert review."
          rules={[
            { name: 'method_description', required: true },
            { name: 'email', required: true, type: 'email' },
            integrityRule,
          ]}
          onBuildData={(s) => ({ ...s, method_file: s.method_file ? Array.from(s.method_file).map((f) => f.name).join(', ') : '' })}
        >
          {({ formState, set, errors }) => (
            <>
              <FormField label="Describe your research method" name="method_description" required error={errors.method_description}>
                <textarea rows={5} value={formState.method_description || ''} onChange={(e) => set('method_description', e.target.value)} placeholder="Design, sample, instruments, analysis plan" />
              </FormField>
              <FormField label="Upload protocol or draft (optional)">
                <FileUpload name="method_file" accept=".pdf,.doc,.docx" onChange={(files) => set('method_file', files)} />
              </FormField>
              <FormField label="Email" name="email" required error={errors.email}>
                <input type="email" value={formState.email || ''} onChange={(e) => set('email', e.target.value)} />
              </FormField>
              <div className="form-group checkbox-group">
                <input type="checkbox" id="method-integrity" checked={!!formState.integrity_ack} onChange={(e) => set('integrity_ack', e.target.checked)} />
                <label htmlFor="method-integrity">I confirm this is my own work and I have course/instructor permission for external methodology review.</label>
              </div>
              {errors.integrity_ack && <span className="form-error visible">{errors.integrity_ack}</span>}
            </>
          )}
        </GenericServiceForm>
      ),
    },
    {
      id: 'stats',
      label: 'Statistics',
      content: (
        <GenericServiceForm
          formName="statistical-analysis"
          submitLabel="Request Analysis"
          title="Statistical Analysis Request"
          description="Request t-tests, ANOVA, regression, or other analyses. You receive tables, syntax, and plain-English interpretation guidance."
          rules={[
            { name: 'analysis_type', required: true },
            { name: 'email', required: true, type: 'email' },
            integrityRule,
          ]}
          onBuildData={(s) => ({ ...s, dataset: s.dataset ? Array.from(s.dataset).map((f) => f.name).join(', ') : '' })}
        >
          {({ formState, set, errors }) => (
            <>
              <FormField label="Analysis type" name="analysis_type" required error={errors.analysis_type}>
                <select value={formState.analysis_type || ''} onChange={(e) => set('analysis_type', e.target.value)}>
                  <option value="">Select...</option>
                  <option value="t-test">Independent / paired t-test</option>
                  <option value="anova">ANOVA / MANOVA</option>
                  <option value="regression">Linear / logistic regression</option>
                  <option value="chi-square">Chi-square</option>
                  <option value="other">Other (describe below)</option>
                </select>
              </FormField>
              <FormField label="Research question / hypotheses" name="hypotheses">
                <textarea rows={3} value={formState.hypotheses || ''} onChange={(e) => set('hypotheses', e.target.value)} />
              </FormField>
              <FormField label="Upload dataset">
                <FileUpload name="dataset" accept=".csv,.xlsx,.sav,.xls" onChange={(files) => set('dataset', files)} />
              </FormField>
              <FormField label="Email" name="email" required error={errors.email}>
                <input type="email" value={formState.email || ''} onChange={(e) => set('email', e.target.value)} />
              </FormField>
              <div className="form-group checkbox-group">
                <input type="checkbox" id="stats-integrity" checked={!!formState.integrity_ack} onChange={(e) => set('integrity_ack', e.target.checked)} />
                <label htmlFor="stats-integrity">I will interpret and write up results in my own words; I understand analysis support is for learning.</label>
              </div>
              {errors.integrity_ack && <span className="form-error visible">{errors.integrity_ack}</span>}
            </>
          )}
        </GenericServiceForm>
      ),
    },
    {
      id: 'citation',
      label: 'Citation',
      content: (
        <GenericServiceForm
          formName="citation-formatting"
          submitLabel="Submit Draft"
          title="Citation & Formatting"
          description="Upload your draft for citation and style checks. We edit and format your existing writing—we do not author new content."
          rules={[
            { name: 'citation_style', required: true },
            { name: 'email', required: true, type: 'email' },
            { name: 'draft', required: true, type: 'file' },
            integrityRule,
          ]}
          onBuildData={(s) => ({ ...s, draft: s.draft ? Array.from(s.draft).map((f) => f.name).join(', ') : '' })}
        >
          {({ formState, set, errors }) => (
            <>
              <FormField label="Citation style" name="citation_style" required error={errors.citation_style}>
                <select value={formState.citation_style || ''} onChange={(e) => set('citation_style', e.target.value)}>
                  <option value="">Select...</option>
                  <option value="APA7">APA 7th</option>
                  <option value="MLA9">MLA 9th</option>
                  <option value="Chicago">Chicago (Notes-Bib)</option>
                  <option value="Harvard">Harvard</option>
                </select>
              </FormField>
              <FormField label="Upload your draft" required error={errors.draft}>
                <FileUpload name="draft" accept=".pdf,.doc,.docx" required onChange={(files) => set('draft', files)} hint="Your authored draft only" />
              </FormField>
              <FormField label="Special instructions" name="notes">
                <textarea rows={2} value={formState.notes || ''} onChange={(e) => set('notes', e.target.value)} />
              </FormField>
              <FormField label="Email" name="email" required error={errors.email}>
                <input type="email" value={formState.email || ''} onChange={(e) => set('email', e.target.value)} />
              </FormField>
              <div className="form-group checkbox-group">
                <input type="checkbox" id="cite-integrity" checked={!!formState.integrity_ack} onChange={(e) => set('integrity_ack', e.target.checked)} />
                <label htmlFor="cite-integrity">This document is my own work. I want formatting and citation editing only.</label>
              </div>
              {errors.integrity_ack && <span className="form-error visible">{errors.integrity_ack}</span>}
            </>
          )}
        </GenericServiceForm>
      ),
    },
  ];

  return <Tabs tabs={tabs} />;
}
