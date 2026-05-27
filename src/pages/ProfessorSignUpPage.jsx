import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';

/* ─── Inline micro-styles (scoped to this page) ─────────────────── */
const S = {
  page: {
    minHeight: 'calc(100vh - var(--header-height) - 40px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4rem 1.25rem',
  },
  card: {
    background: 'rgba(255,255,255,0.96)',
    border: '1px solid rgba(30, 58, 95, 0.12)',
    borderRadius: '16px',
    boxShadow: '0 24px 64px rgba(30,58,95,0.12), 0 2px 8px rgba(0,0,0,0.06)',
    padding: '3rem 2.5rem',
    width: '100%',
    maxWidth: '560px',
    backdropFilter: 'blur(12px)',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
    background: 'rgba(30, 58, 95, 0.08)',
    color: 'var(--navy)',
    fontWeight: 600,
    fontSize: '0.8rem',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    padding: '0.35rem 0.85rem',
    borderRadius: '99px',
    marginBottom: '1.25rem',
    border: '1px solid rgba(30,58,95,0.12)',
  },
  title: {
    fontSize: 'clamp(1.6rem, 3.5vw, 2.1rem)',
    fontFamily: 'var(--font-serif)',
    color: 'var(--navy)',
    fontWeight: 700,
    lineHeight: 1.2,
    marginBottom: '0.5rem',
  },
  subtitle: {
    color: 'var(--gray-500)',
    fontSize: '0.95rem',
    marginBottom: '2rem',
    lineHeight: 1.6,
  },
  divider: {
    borderTop: '1px solid var(--gray-200)',
    margin: '1.75rem 0',
  },
  label: {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: 600,
    color: 'var(--gray-700)',
    marginBottom: '0.4rem',
  },
  input: {
    width: '100%',
    padding: '0.7rem 0.9rem',
    fontSize: '0.95rem',
    border: '1px solid var(--gray-300)',
    borderRadius: 'var(--radius)',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    background: 'var(--white)',
  },
  inputFocus: {
    borderColor: 'var(--accent)',
    boxShadow: '0 0 0 3px rgba(49, 130, 206, 0.12)',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  group: {
    marginBottom: '1.1rem',
  },
  error: {
    color: 'var(--danger)',
    fontSize: '0.8rem',
    marginTop: '0.3rem',
    display: 'block',
  },
  select: {
    width: '100%',
    padding: '0.7rem 0.9rem',
    fontSize: '0.95rem',
    border: '1px solid var(--gray-300)',
    borderRadius: 'var(--radius)',
    background: 'var(--white)',
    fontFamily: 'inherit',
    outline: 'none',
    cursor: 'pointer',
  },
  checkbox: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.6rem',
    marginBottom: '0.85rem',
  },
  checkboxLabel: {
    fontSize: '0.875rem',
    color: 'var(--gray-700)',
    lineHeight: 1.5,
  },
  btn: {
    width: '100%',
    padding: '0.85rem',
    background: 'var(--navy)',
    color: 'var(--white)',
    fontWeight: 700,
    fontSize: '1rem',
    border: 'none',
    borderRadius: 'var(--radius)',
    cursor: 'pointer',
    fontFamily: 'inherit',
    letterSpacing: '0.01em',
    transition: 'background 0.2s, box-shadow 0.2s, transform 0.15s',
    marginTop: '0.5rem',
  },
  btnHover: {
    background: 'var(--navy-dark)',
    transform: 'translateY(-1px)',
    boxShadow: '0 6px 20px rgba(30,58,95,0.25)',
  },
  successBox: {
    background: 'rgba(56, 161, 105, 0.08)',
    border: '1px solid rgba(56,161,105,0.3)',
    borderRadius: 'var(--radius)',
    padding: '1.25rem',
    textAlign: 'center',
    color: 'var(--success)',
    fontWeight: 600,
  },
  footer: {
    textAlign: 'center',
    marginTop: '1.5rem',
    fontSize: '0.875rem',
    color: 'var(--gray-500)',
  },
  dividerText: {
    textAlign: 'center',
    position: 'relative',
    margin: '1.5rem 0',
    color: 'var(--gray-500)',
    fontSize: '0.85rem',
  },
  perks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.55rem',
    marginBottom: '1.75rem',
  },
  perk: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.55rem',
    fontSize: '0.875rem',
    color: 'var(--gray-700)',
  },
  perkIcon: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    background: 'rgba(30,58,95,0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.7rem',
    color: 'var(--navy)',
    flexShrink: 0,
  },
};

const PERKS = [
  'Priority consultant matching for faculty projects',
  'Discounted institutional pricing for student referrals',
  'Dedicated grant & publication support track',
  'Mutual NDA available before file exchange',
];

/* ─── Smart input component ──────────────────────────────────────── */
function Input({ label, name, type = 'text', value, onChange, error, required, placeholder, autoComplete }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={S.group}>
      <label style={S.label} htmlFor={`pf-${name}`}>
        {label}{required && <span style={{ color: 'var(--danger)' }}> *</span>}
      </label>
      <input
        id={`pf-${name}`}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        style={{ ...S.input, ...(focused ? S.inputFocus : {}) }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {error && <span style={S.error}>{error}</span>}
    </div>
  );
}

/* ─── Main component ─────────────────────────────────────────────── */
export default function ProfessorSignUpPage() {
  const { signUp } = useAuth();
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', password: '', confirmPassword: '',
    institution: '', department: '', title: '', researchArea: '',
    agreeTerms: false, agreeIntegrity: false,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [btnHover, setBtnHover] = useState(false);

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  function validate() {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required.';
    if (!form.lastName.trim()) e.lastName = 'Last name is required.';
    if (!form.email.trim()) e.email = 'Email address is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.password) e.password = 'Password is required.';
    else if (form.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (form.confirmPassword !== form.password) e.confirmPassword = 'Passwords do not match.';
    if (!form.institution.trim()) e.institution = 'Institution is required.';
    if (!form.agreeTerms) e.agreeTerms = 'You must accept the Terms of Service.';
    if (!form.agreeIntegrity) e.agreeIntegrity = 'You must acknowledge the integrity policy.';
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    setErrors({});
    // Simulate async register
    await new Promise(r => setTimeout(r, 900));
    const fullName = `${form.firstName.trim()} ${form.lastName.trim()}`;
    const result = signUp({
      name: fullName,
      email: form.email.trim(),
      password: form.password,
      institution: form.institution.trim(),
      role: 'professor',
    });
    setSubmitting(false);
    if (result.ok) {
      setSuccess(true);
    } else {
      setErrors({ email: result.error });
    }
  }

  return (
    <main>
      <div style={S.page}>
        <div style={S.card}>
          {/* Header */}
          <div style={S.badge}>
            <span>🎓</span> Faculty Registration
          </div>
          <h1 style={S.title}>Create a Faculty Account</h1>
          <p style={S.subtitle}>
            Join AcademiScope as a professor or principal investigator to access
            dedicated grant, publication, and research analysis support.
          </p>

          {/* Perks */}
          <div style={S.perks}>
            {PERKS.map(p => (
              <div key={p} style={S.perk}>
                <div style={S.perkIcon}>✓</div>
                <span>{p}</span>
              </div>
            ))}
          </div>

          <hr style={S.divider} />

          {success ? (
            <div style={S.successBox}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎉</div>
              <div>Account created! Welcome to AcademiScope.</div>
              <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', fontWeight: 400, color: 'var(--gray-700)' }}>
                You can now{' '}
                <Link to="/portal" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  sign in to your portal
                </Link>{' '}
                to start a project.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Name row */}
              <div style={S.row}>
                <Input
                  label="First Name" name="firstName" required
                  value={form.firstName} onChange={e => set('firstName', e.target.value)}
                  error={errors.firstName} placeholder="Jane" autoComplete="given-name"
                />
                <Input
                  label="Last Name" name="lastName" required
                  value={form.lastName} onChange={e => set('lastName', e.target.value)}
                  error={errors.lastName} placeholder="Doe" autoComplete="family-name"
                />
              </div>

              <Input
                label="Institutional Email" name="email" type="email" required
                value={form.email} onChange={e => set('email', e.target.value)}
                error={errors.email} placeholder="j.doe@university.edu" autoComplete="email"
              />

              {/* Password row */}
              <div style={S.row}>
                <Input
                  label="Password" name="password" type="password" required
                  value={form.password} onChange={e => set('password', e.target.value)}
                  error={errors.password} placeholder="Min. 8 characters" autoComplete="new-password"
                />
                <Input
                  label="Confirm Password" name="confirmPassword" type="password" required
                  value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)}
                  error={errors.confirmPassword} placeholder="Repeat password" autoComplete="new-password"
                />
              </div>

              <Input
                label="Institution / University" name="institution" required
                value={form.institution} onChange={e => set('institution', e.target.value)}
                error={errors.institution} placeholder="University of Oxford" autoComplete="organization"
              />

              {/* Department & title row */}
              <div style={S.row}>
                <Input
                  label="Department (optional)" name="department"
                  value={form.department} onChange={e => set('department', e.target.value)}
                  placeholder="e.g. Psychology"
                />
                <div style={S.group}>
                  <label style={S.label} htmlFor="pf-title">Academic Title</label>
                  <select
                    id="pf-title"
                    style={S.select}
                    value={form.title}
                    onChange={e => set('title', e.target.value)}
                  >
                    <option value="">Select…</option>
                    <option value="lecturer">Lecturer</option>
                    <option value="assistant_prof">Assistant Professor</option>
                    <option value="associate_prof">Associate Professor</option>
                    <option value="professor">Professor</option>
                    <option value="principal_investigator">Principal Investigator</option>
                    <option value="researcher">Research Fellow</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div style={S.group}>
                <label style={S.label} htmlFor="pf-researchArea">Primary Research Area (optional)</label>
                <input
                  id="pf-researchArea"
                  style={S.input}
                  value={form.researchArea}
                  onChange={e => set('researchArea', e.target.value)}
                  placeholder="e.g. Quantitative Social Science"
                />
              </div>

              <hr style={S.divider} />

              {/* Agreements */}
              <div style={S.checkbox}>
                <input
                  type="checkbox"
                  id="pf-terms"
                  checked={form.agreeTerms}
                  onChange={e => set('agreeTerms', e.target.checked)}
                  style={{ marginTop: '2px', flexShrink: 0 }}
                />
                <label htmlFor="pf-terms" style={S.checkboxLabel}>
                  I agree to AcademiScope's{' '}
                  <Link to="/terms" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                    Privacy Policy
                  </Link>.
                </label>
              </div>
              {errors.agreeTerms && <span style={S.error}>{errors.agreeTerms}</span>}

              <div style={S.checkbox}>
                <input
                  type="checkbox"
                  id="pf-integrity"
                  checked={form.agreeIntegrity}
                  onChange={e => set('agreeIntegrity', e.target.checked)}
                  style={{ marginTop: '2px', flexShrink: 0 }}
                />
                <label htmlFor="pf-integrity" style={S.checkboxLabel}>
                  I confirm that I hold institutional authorization for external research consulting and
                  understand that AcademiScope provides coaching and analytical support, not undisclosed authorship.
                </label>
              </div>
              {errors.agreeIntegrity && <span style={S.error}>{errors.agreeIntegrity}</span>}

              <button
                type="submit"
                disabled={submitting}
                style={{ ...S.btn, ...(btnHover && !submitting ? S.btnHover : {}) }}
                onMouseEnter={() => setBtnHover(true)}
                onMouseLeave={() => setBtnHover(false)}
              >
                {submitting ? 'Creating your account…' : 'Create Faculty Account'}
              </button>
            </form>
          )}

          <p style={S.footer}>
            Already have an account?{' '}
            <Link to="/portal" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              Sign in
            </Link>{' '}
            · Need help?{' '}
            <Link to="/professors" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              View faculty services
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
