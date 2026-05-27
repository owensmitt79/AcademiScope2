import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../utils/AuthContext';
import { COUNTRIES } from '../utils/countries';

// ─── Shared helpers ────────────────────────────────────────────────────────

function Avatar({ initials, size = 36, color = '#1e3a5f' }) {
  return (
    <span
      className="portal-avatar"
      style={{ width: size, height: size, fontSize: size * 0.38, background: color }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

const STAGE_LABELS = ['Intake Received', 'Consultant Assigned', 'In Progress', 'Draft Review', 'Completed'];
const STATUS_COLORS = { paid: '#38a169', unpaid: '#e53e3e', pending: '#d69e2e' };

// ─── Auth View ─────────────────────────────────────────────────────────────

function AuthView() {
  const { signIn, signUp } = useAuth();
  const [tab, setTab] = useState('signin');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Sign-in state
  const [siEmail, setSiEmail] = useState('');
  const [siPassword, setSiPassword] = useState('');

  // Sign-up state
  const [suName, setSuName] = useState('');
  const [suEmail, setSuEmail] = useState('');
  const [suInstitution, setSuInstitution] = useState('');
  const [suLocation, setSuLocation] = useState('');
  const [suPassword, setSuPassword] = useState('');
  const [suConfirm, setSuConfirm] = useState('');

  function handleSignIn(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      const result = signIn(siEmail, siPassword);
      if (!result.ok) setError(result.error);
      setLoading(false);
    }, 600);
  }

  function handleSignUp(e) {
    e.preventDefault();
    setError('');
    if (suPassword !== suConfirm) { setError('Passwords do not match.'); return; }
    if (suPassword.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    setTimeout(() => {
      const result = signUp({ name: suName, email: suEmail, password: suPassword, institution: suInstitution, location: suLocation });
      if (!result.ok) setError(result.error);
      setLoading(false);
    }, 700);
  }


  return (
    <div className="portal-auth-wrap">
      {/* Left brand panel */}
      <div className="portal-auth-brand">
        <div className="portal-auth-brand__inner">
          <div className="portal-auth-brand__logo">
            <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="6" fill="white" fillOpacity="0.15" />
              <path d="M8 22V10h4.5c3 0 5 1.6 5 4.2 0 2.1-1.2 3.5-3.2 4l4.7 3.8H16l-4.2-3.4V22H8zm4-8.2h1.8c1.4 0 2.2-.7 2.2-1.8S15.2 10 13.8 10H12v3.8z" fill="white" />
            </svg>
            <span>AcademiScope</span>
          </div>
          <h1 className="portal-auth-brand__title">Your Research <br />Command Centre</h1>
          <p className="portal-auth-brand__sub">Track every milestone, communicate with your PhD consultant, and manage your files — all in one secure workspace.</p>
          <ul className="portal-auth-brand__list">
            <li><span className="portal-brand-check">✓</span> Real-time project progress tracking</li>
            <li><span className="portal-brand-check">✓</span> Encrypted file center</li>
            <li><span className="portal-brand-check">✓</span> Direct Ph.D. consultant messaging</li>
            <li><span className="portal-brand-check">✓</span> Milestone-based invoicing</li>
          </ul>

        </div>
      </div>

      {/* Right form panel */}
      <div className="portal-auth-form-panel">
        <div className="portal-auth-card">
          <div className="portal-auth-tabs">
            <button
              className={`portal-auth-tab${tab === 'signin' ? ' active' : ''}`}
              onClick={() => { setTab('signin'); setError(''); }}
            >Sign In</button>
            <button
              className={`portal-auth-tab${tab === 'signup' ? ' active' : ''}`}
              onClick={() => { setTab('signup'); setError(''); }}
            >Create Account</button>
          </div>

          {error && <div className="portal-auth-error">{error}</div>}

          {tab === 'signin' ? (
            <form className="portal-auth-form" onSubmit={handleSignIn}>
              <div className="portal-field">
                <label htmlFor="si-email">Email address</label>
                <input id="si-email" type="email" required value={siEmail} onChange={e => setSiEmail(e.target.value)} placeholder="you@university.edu" />
              </div>
              <div className="portal-field">
                <label htmlFor="si-password">Password</label>
                <input id="si-password" type="password" required value={siPassword} onChange={e => setSiPassword(e.target.value)} placeholder="••••••••" />
              </div>
              <button type="submit" className="portal-submit-btn" disabled={loading}>
                {loading ? <span className="portal-spinner" /> : 'Sign In to Portal'}
              </button>

              <p className="portal-auth-switch">
                New to AcademiScope?{' '}
                <button type="button" className="portal-link-btn" onClick={() => { setTab('signup'); setError(''); }}>Create a free account</button>
              </p>
            </form>
          ) : (
            <form className="portal-auth-form" onSubmit={handleSignUp}>
              <div className="portal-field">
                <label htmlFor="su-name">Full name</label>
                <input id="su-name" type="text" required value={suName} onChange={e => setSuName(e.target.value)} placeholder="Jane Doe" />
              </div>
              <div className="portal-field">
                <label htmlFor="su-email">Email address</label>
                <input id="su-email" type="email" required value={suEmail} onChange={e => setSuEmail(e.target.value)} placeholder="you@university.edu" />
              </div>
              <div className="portal-field">
                <label htmlFor="su-inst">Institution <span style={{ fontWeight: 400, color: '#718096' }}>(optional)</span></label>
                <input id="su-inst" type="text" value={suInstitution} onChange={e => setSuInstitution(e.target.value)} placeholder="e.g. University of Oxford" />
              </div>
              <div className="portal-field">
                <label htmlFor="su-location">Location <span style={{ fontWeight: 400, color: '#718096' }}>(optional)</span></label>
                <select id="su-location" value={suLocation} onChange={e => setSuLocation(e.target.value)}>
                  <option value="">Select your country...</option>
                  {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="portal-field">
                <label htmlFor="su-pass">Password</label>
                <input id="su-pass" type="password" required value={suPassword} onChange={e => setSuPassword(e.target.value)} placeholder="Min. 6 characters" />
              </div>
              <div className="portal-field">
                <label htmlFor="su-confirm">Confirm password</label>
                <input id="su-confirm" type="password" required value={suConfirm} onChange={e => setSuConfirm(e.target.value)} placeholder="Repeat password" />
              </div>
              <button type="submit" className="portal-submit-btn" disabled={loading}>
                {loading ? <span className="portal-spinner" /> : 'Create My Account'}
              </button>
              <p className="portal-auth-switch">
                Already have an account?{' '}
                <button type="button" className="portal-link-btn" onClick={() => { setTab('signin'); setError(''); }}>Sign in here</button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard ─────────────────────────────────────────────────────────────

function ProjectStepper({ stageIndex }) {
  return (
    <div className="portal-stepper">
      {STAGE_LABELS.map((label, i) => {
        const done = i < stageIndex;
        const active = i === stageIndex - 1;
        return (
          <div key={label} className={`portal-step${done ? ' done' : ''}${active ? ' active' : ''}`}>
            <div className="portal-step__dot">
              {done ? '✓' : <span>{i + 1}</span>}
            </div>
            <span className="portal-step__label">{label}</span>
            {i < STAGE_LABELS.length - 1 && <div className={`portal-step__line${done ? ' done' : ''}`} />}
          </div>
        );
      })}
    </div>
  );
}

function ProjectCard({ project, onSelect, isSelected }) {
  return (
    <button
      className={`portal-project-card${isSelected ? ' selected' : ''}`}
      onClick={() => onSelect(project.id)}
    >
      <div className="portal-project-card__header">
        <span className="portal-project-card__title">{project.title}</span>
        <span className="portal-project-card__type">{project.type}</span>
      </div>
      <div className="portal-project-card__meta">
        <span>🎓 {project.consultant}</span>
        <span>📅 Due {project.deadline}</span>
      </div>
      <div className="portal-project-card__bar-wrap">
        <div className="portal-progress-bar">
          <div className="portal-progress-bar__fill" style={{ width: `${project.progress}%` }} />
        </div>
        <span className="portal-progress-pct">{project.progress}%</span>
      </div>
    </button>
  );
}

// ─── Tab panels ────────────────────────────────────────────────────────────

function OverviewPanel({ projects, activeId, setActiveId }) {
  const project = projects.find(p => p.id === activeId);

  if (!project) return (
    <div className="portal-empty">
      <p>Select a project to see details.</p>
    </div>
  );

  return (
    <div className="portal-overview">
      <div className="portal-overview__top">
        <div>
          <h3 className="portal-overview__title">{project.title}</h3>
          <p className="portal-overview__desc">{project.description}</p>
        </div>
        <div className="portal-overview__stats">
          <div className="portal-stat">
            <span className="portal-stat__value">{project.progress}%</span>
            <span className="portal-stat__label">Complete</span>
          </div>
          <div className="portal-stat">
            <span className="portal-stat__value">{project.deadline}</span>
            <span className="portal-stat__label">Deadline</span>
          </div>
          <div className="portal-stat">
            <span className="portal-stat__value" style={{ fontSize: '0.95rem' }}>{project.consultant.split(' ').slice(0,2).join(' ')}</span>
            <span className="portal-stat__label">Consultant</span>
          </div>
        </div>
      </div>
      <div className="portal-progress-bar portal-progress-bar--lg">
        <div className="portal-progress-bar__fill" style={{ width: `${project.progress}%` }} />
      </div>
      <div className="portal-stepper-wrap">
        <ProjectStepper stageIndex={project.stageIndex} />
      </div>
    </div>
  );
}

function MessagesPanel({ projectId }) {
  const { messages, sendMessage, projects } = useAuth();
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);
  const msgs = messages[projectId] || [];
  const project = projects.find(p => p.id === projectId);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs.length]);

  function handleSend(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setSending(true);
    sendMessage(projectId, text);
    setText('');
    setTimeout(() => setSending(false), 200);
  }

  function formatTime(iso) {
    try {
      return new Date(iso).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch { return ''; }
  }

  return (
    <div className="portal-chat">
      <div className="portal-chat__header">
        <Avatar initials={project?.consultantAvatar || '?'} size={38} color="#2c5282" />
        <div>
          <strong>{project?.consultant || 'Consultant'}</strong>
          <span className="portal-chat__status">● Online</span>
        </div>
      </div>
      <div className="portal-chat__messages">
        {msgs.length === 0 && (
          <div className="portal-empty">No messages yet. Say hello!</div>
        )}
        {msgs.map((m) => (
          <div key={m.id} className={`portal-bubble-wrap${m.from === 'student' ? ' portal-bubble-wrap--student' : ''}`}>
            {m.from !== 'student' && <Avatar initials={m.avatar} size={32} color="#2c5282" />}
            <div className={`portal-bubble${m.from === 'student' ? ' portal-bubble--student' : ''}`}>
              <p>{m.text}</p>
              <span className="portal-bubble__time">{formatTime(m.time)}</span>
            </div>
            {m.from === 'student' && <Avatar initials={m.avatar} size={32} color="#1e3a5f" />}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <form className="portal-chat__input-row" onSubmit={handleSend}>
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Type a message to your consultant…"
          className="portal-chat__input"
          disabled={sending}
        />
        <button type="submit" className="portal-chat__send" disabled={!text.trim() || sending}>
          Send ↗
        </button>
      </form>
    </div>
  );
}

function FilesPanel({ projectId }) {
  const { files, addFile } = useAuth();
  const [uploading, setUploading] = useState(false);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef(null);
  const projectFiles = files[projectId] || [];

  function handleFiles(fileList) {
    if (!fileList?.length) return;
    setUploading(true);
    setTimeout(() => {
      Array.from(fileList).forEach(f => addFile(projectId, f));
      setUploading(false);
    }, 1200);
  }

  return (
    <div className="portal-files">
      <div
        className={`portal-dropzone${drag ? ' portal-dropzone--active' : ''}`}
        onDragOver={e => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={e => { e.preventDefault(); setDrag(false); handleFiles(e.dataTransfer.files); }}
        onClick={() => inputRef.current?.click()}
      >
        <input ref={inputRef} type="file" multiple style={{ display: 'none' }} onChange={e => handleFiles(e.target.files)} />
        {uploading ? (
          <><span className="portal-spinner portal-spinner--dark" /> <span>Encrypting &amp; uploading…</span></>
        ) : (
          <><span className="portal-dropzone__icon">🔒</span><span>Drag &amp; drop files, or <strong>click to browse</strong></span><span className="portal-dropzone__hint">All files encrypted in transit and at rest</span></>
        )}
      </div>
      {projectFiles.length === 0 ? (
        <div className="portal-empty">No files uploaded yet.</div>
      ) : (
        <ul className="portal-file-list">
          {projectFiles.map(f => (
            <li key={f.id} className="portal-file-item">
              <span className="portal-file-icon">{f.name.endsWith('.pdf') ? '📄' : f.name.endsWith('.docx') || f.name.endsWith('.doc') ? '📝' : f.name.endsWith('.sav') || f.name.endsWith('.csv') ? '📊' : '📎'}</span>
              <div className="portal-file-info">
                <span className="portal-file-name">{f.name}</span>
                <span className="portal-file-meta">{f.size} · Uploaded {f.uploadedAt}{f.fromConsultant ? ' · From consultant' : ''}</span>
              </div>
              {f.encrypted && <span className="portal-enc-badge">🔒 Encrypted</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function InvoicesPanel({ projectId }) {
  const { invoices, payInvoice, paymentModes } = useAuth();
  const [paying, setPaying] = useState(null);
  const [paid, setPaid] = useState(null);
  const projectInvoices = invoices[projectId] || [];

  function handlePay(invId) {
    if (paying === invId) {
      setPaying(null);
    } else {
      setPaying(invId);
    }
  }

  function simulatePayment(invId) {
    setPaying('processing');
    setTimeout(() => {
      payInvoice(projectId, invId);
      setPaying(null);
      setPaid(invId);
      setTimeout(() => setPaid(null), 3000);
    }, 1400);
  }

  const total = projectInvoices.reduce((s, i) => s + i.amount, 0);
  const paidTotal = projectInvoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0);

  return (
    <div className="portal-invoices">
      {projectInvoices.length === 0 ? (
        <div className="portal-empty">No invoices yet for this project.</div>
      ) : (
        <>
          <div className="portal-invoice-summary">
            <div className="portal-inv-stat"><span>£{paidTotal.toFixed(2)}</span><small>Paid</small></div>
            <div className="portal-inv-stat portal-inv-stat--due"><span>£{(total - paidTotal).toFixed(2)}</span><small>Outstanding</small></div>
            <div className="portal-inv-stat portal-inv-stat--total"><span>£{total.toFixed(2)}</span><small>Total</small></div>
          </div>
          {paid && (
            <div className="portal-pay-success">✅ Payment processed successfully!</div>
          )}
          <ul className="portal-invoice-list">
            {projectInvoices.map(inv => (
              <li key={inv.id} style={{ display: 'flex', flexDirection: 'column', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px', marginBottom: '0.75rem', overflow: 'hidden' }}>
                <div className="portal-invoice-item" style={{ border: 'none', marginBottom: 0 }}>
                  <div className="portal-invoice-left">
                    <span className="portal-invoice-label">{inv.label}</span>
                    <span className="portal-invoice-due">Due: {inv.dueDate}</span>
                  </div>
                  <div className="portal-invoice-right">
                    <span className="portal-invoice-amount">£{inv.amount.toFixed(2)}</span>
                    <span
                      className="portal-invoice-status"
                      style={{ background: `${STATUS_COLORS[inv.status]}22`, color: STATUS_COLORS[inv.status] }}
                    >
                      {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
                    </span>
                    {inv.status === 'unpaid' && (
                      <button
                        className="portal-pay-btn"
                        disabled={paying === 'processing'}
                        onClick={() => handlePay(inv.id)}
                      >
                        {paying === 'processing' ? <span className="portal-spinner portal-spinner--sm" /> : paying === inv.id ? 'Cancel' : 'Pay Now'}
                      </button>
                    )}
                  </div>
                </div>
                {paying === inv.id && (
                  <div style={{ padding: '1rem', background: '#f7fafc', borderTop: '1px solid #e2e8f0' }}>
                    <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#1e3a5f' }}>Payment Instructions</h4>
                    {paymentModes.length === 0 ? (
                      <p style={{ fontSize: '0.85rem', color: '#718096' }}>No payment methods are currently configured. Please contact support.</p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {paymentModes.map(pm => (
                          <div key={pm.id} style={{ background: '#fff', border: '1px solid #cbd5e0', padding: '0.75rem', borderRadius: '4px' }}>
                            <strong style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.85rem' }}>{pm.type}</strong>
                            <pre style={{ fontSize: '0.8rem', color: '#4a5568', whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{pm.details}</pre>
                          </div>
                        ))}
                      </div>
                    )}
                    <button 
                      className="portal-submit-btn" 
                      style={{ marginTop: '1rem', width: 'auto', padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                      onClick={() => simulatePayment(inv.id)}
                    >
                      I have made the payment
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function NewProjectPanel({ onCreated }) {
  const { addProject } = useAuth();
  const [form, setForm] = useState({ title: '', type: 'course', description: '', deadline: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      addProject(form);
      setLoading(false);
      setSuccess(true);
      setForm({ title: '', type: 'course', description: '', deadline: '' });
      setTimeout(() => { setSuccess(false); onCreated(); }, 2000);
    }, 800);
  }

  return (
    <div className="portal-new-project">
      <h3 className="portal-panel-title">Request a New Project</h3>
      {success && <div className="portal-pay-success">✅ Project submitted! Switching to your projects…</div>}
      <form className="portal-auth-form" onSubmit={handleSubmit}>
        <div className="portal-field">
          <label htmlFor="np-title">Project title</label>
          <input id="np-title" type="text" required value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Chapter 3 Statistical Analysis" />
        </div>
        <div className="portal-field">
          <label htmlFor="np-type">Project type</label>
          <select id="np-type" value={form.type} onChange={e => set('type', e.target.value)}>
            <option value="course">Course Assignment</option>
            <option value="thesis">Thesis / Dissertation</option>
            <option value="publication">Publication</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="portal-field">
          <label htmlFor="np-desc">Brief description</label>
          <textarea id="np-desc" rows={4} required value={form.description} onChange={e => set('description', e.target.value)} placeholder="Describe the research support you need…" />
        </div>
        <div className="portal-field">
          <label htmlFor="np-deadline">Target deadline</label>
          <input id="np-deadline" type="date" required value={form.deadline} onChange={e => set('deadline', e.target.value)} />
        </div>
        <button type="submit" className="portal-submit-btn" disabled={loading}>
          {loading ? <span className="portal-spinner" /> : 'Submit Project Request'}
        </button>
      </form>
    </div>
  );
}

function Dashboard() {
  const { user, getUserProjects, signOut } = useAuth();
  const projects = getUserProjects();
  const [activeId, setActiveId] = useState(projects[0]?.id || null);
  const [tab, setTab] = useState('overview');
  const activeProj = projects.find(p => p.id === activeId);

  const TABS = [
    { id: 'overview', label: '📋 Overview' },
    { id: 'messages', label: '💬 Messages' },
    { id: 'files', label: '🗂 Files' },
    { id: 'invoices', label: '💳 Invoices' },
    { id: 'new', label: '＋ New Project' },
  ];

  return (
    <div className="portal-dashboard">
      {/* Sidebar */}
      <aside className="portal-sidebar">
        <div className="portal-sidebar__user">
          <Avatar
            initials={user.name.split(' ').map(n => n[0]).join('')}
            size={48}
            color="#2c5282"
          />
          <div>
            <strong className="portal-sidebar__name">{user.name}</strong>
            <span className="portal-sidebar__inst">{user.institution || user.email}</span>
          </div>
        </div>
        <p className="portal-sidebar__label">Your Projects</p>
        <div className="portal-projects-list">
          {projects.length === 0 && <p className="portal-empty-sm">No projects yet. Add one!</p>}
          {projects.map(p => (
            <ProjectCard
              key={p.id}
              project={p}
              isSelected={activeId === p.id}
              onSelect={(id) => { setActiveId(id); setTab('overview'); }}
            />
          ))}
        </div>
        <button className="portal-sidebar__signout" onClick={signOut}>Sign Out</button>
      </aside>

      {/* Main panel */}
      <div className="portal-main">
        <div className="portal-tabs">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`portal-tab-btn${tab === t.id ? ' active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="portal-panel">
          {tab === 'overview' && <OverviewPanel projects={projects} activeId={activeId} setActiveId={setActiveId} />}
          {activeProj?.locked && (tab === 'messages' || tab === 'files') ? (
            <div className="portal-empty-state" style={{ textAlign: 'center', padding: '4rem 2rem', background: '#fff', borderRadius: '8px', border: '1px solid #e53e3e' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
              <h2 style={{ color: '#e53e3e', marginBottom: '0.5rem' }}>Project Locked</h2>
              <p style={{ color: '#4a5568', maxWidth: '400px', margin: '0 auto' }}>
                Access to the file center and communications for this project has been suspended pending payment confirmation. Please visit the <strong>Invoices</strong> tab to settle any outstanding balances.
              </p>
              <button className="portal-submit-btn" style={{ width: 'auto', marginTop: '1.5rem', padding: '0.5rem 1.5rem' }} onClick={() => setTab('invoices')}>
                Go to Invoices
              </button>
            </div>
          ) : (
            <>
              {tab === 'messages' && activeId && <MessagesPanel projectId={activeId} />}
              {tab === 'files' && activeId && <FilesPanel projectId={activeId} />}
            </>
          )}
          {tab === 'invoices' && activeId && <InvoicesPanel projectId={activeId} />}
          {tab === 'new' && <NewProjectPanel onCreated={() => { setTab('overview'); }} />}
          {(tab === 'messages' || tab === 'files' || tab === 'invoices') && !activeId && (
            <div className="portal-empty">Please select a project first.</div>
          )}
        </div>
      </div>
    </div>
  );
}

import AdminDashboard from './AdminDashboard';

// ─── Page root ─────────────────────────────────────────────────────────────

export default function PortalPage() {
  const { user } = useAuth();
  
  if (user?.role === 'admin') {
    return <AdminDashboard />;
  }

  return (
    <div className="portal-page">
      {user ? <Dashboard /> : <AuthView />}
    </div>
  );
}
