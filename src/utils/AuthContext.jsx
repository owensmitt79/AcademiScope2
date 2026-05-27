import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// ─── Seed data ─────────────────────────────────────────────────────────────

const CLIENT_USER = {
  id: 'client-001',
  name: 'Jane Doe',
  email: 'student@example.com',
  password: 'student',
  institution: 'University of Oxford',
  joined: '2026-01-15',
  role: 'client',
};

const ADMIN_USER = {
  id: 'admin-001',
  name: 'System Admin',
  email: 'admin@academiscope.com',
  password: 'admin',
  institution: 'AcademiScope',
  joined: '2026-01-01',
  role: 'admin',
};

const DEMO_USER = {
  id: 'demo-001',
  name: 'Demo Student',
  email: 'demo@example.com',
  password: 'demo',
  institution: 'Demo University',
  joined: '2026-05-01',
  role: 'client',
};

const INITIAL_PROJECTS = [
  {
    id: 'proj-001',
    userId: 'client-001',
    title: 'Dissertation — Quantitative Chapter',
    type: 'thesis',
    stage: 'analysis',
    stageIndex: 3,
    description:
      'SPSS regression analysis (ANOVA + multiple regression) for Chapter 4. Dataset has 312 respondents. APA 7th output tables required.',
    consultant: 'Dr. Sarah Jenkins',
    consultantAvatar: 'SJ',
    deadline: '2026-06-10',
    progress: 60,
    createdAt: '2026-05-01',
    updatedAt: '2026-05-20',
  },
  {
    id: 'proj-002',
    userId: 'demo-001',
    title: 'APA 7th Edition Structural Edit',
    type: 'course',
    stage: 'assigned',
    stageIndex: 2,
    description:
      'Structural and citation editing for a 6,200-word literature review. APA 7th, Chicago back-check, and reference list audit.',
    consultant: 'Dr. Marcus Webb',
    consultantAvatar: 'MW',
    deadline: '2026-06-25',
    progress: 20,
    createdAt: '2026-05-15',
    updatedAt: '2026-05-18',
  },
];

const INITIAL_MESSAGES = {
  'proj-001': [
    {
      id: 'msg-001',
      from: 'consultant',
      name: 'Dr. Sarah Jenkins',
      avatar: 'SJ',
      text: 'Hello Jane! I have received your dataset and started the preliminary diagnostics. Your sample size (n=312) is excellent for the planned regression. I will share the normality test outputs by tomorrow.',
      time: '2026-05-20T09:15:00Z',
    },
    {
      id: 'msg-002',
      from: 'student',
      name: 'Jane Doe',
      avatar: 'JD',
      text: 'Thank you Dr. Jenkins! Should I be worried about the two outliers I flagged in the data notes? The survey platform showed them as incomplete responses.',
      time: '2026-05-20T10:32:00Z',
    },
    {
      id: 'msg-003',
      from: 'consultant',
      name: 'Dr. Sarah Jenkins',
      avatar: 'SJ',
      text: 'Great question. I reviewed those two rows — they are missing more than 40% of the Likert-scale items, so I will exclude them via listwise deletion with full documentation in the Methods notes. This keeps n=310, still very strong.',
      time: '2026-05-20T11:48:00Z',
    },
  ],
  'proj-002': [
    {
      id: 'msg-101',
      from: 'consultant',
      name: 'Dr. Marcus Webb',
      avatar: 'MW',
      text: 'Hi Jane, I have been assigned to your APA structural edit. Could you please confirm whether the reference list should follow APA 7th or whether your institution uses a modified style guide?',
      time: '2026-05-18T14:00:00Z',
    },
    {
      id: 'msg-102',
      from: 'student',
      name: 'Jane Doe',
      avatar: 'JD',
      text: 'Standard APA 7th please. My supervisor confirmed that last week. The paper is uploaded in the File Center.',
      time: '2026-05-18T15:20:00Z',
    },
  ],
};

const INITIAL_FILES = {
  'proj-001': [
    { id: 'f-001', name: 'Chapter4_Dataset_v2.sav', size: '1.4 MB', uploadedAt: '2026-05-01', encrypted: true },
    { id: 'f-002', name: 'Dissertation_Ch4_Draft.docx', size: '487 KB', uploadedAt: '2026-05-03', encrypted: true },
    { id: 'f-003', name: 'SPSS_Output_Prelim.pdf', size: '320 KB', uploadedAt: '2026-05-20', encrypted: true, fromConsultant: true },
  ],
  'proj-002': [
    { id: 'f-101', name: 'LitReview_Final_Draft.docx', size: '612 KB', uploadedAt: '2026-05-15', encrypted: true },
    { id: 'f-102', name: 'Reference_List_Raw.docx', size: '98 KB', uploadedAt: '2026-05-15', encrypted: true },
  ],
};

const INITIAL_INVOICES = {
  'proj-001': [
    { id: 'inv-001', label: 'Kickoff Deposit (50%)', amount: 137.50, status: 'paid', dueDate: '2026-05-01' },
    { id: 'inv-002', label: 'Data Analysis & Tables', amount: 82.50, status: 'unpaid', dueDate: '2026-06-01' },
    { id: 'inv-003', label: 'Final Delivery & Revisions', amount: 55.00, status: 'pending', dueDate: '2026-06-10' },
  ],
  'proj-002': [
    { id: 'inv-101', label: 'Kickoff Deposit (50%)', amount: 87.50, status: 'paid', dueDate: '2026-05-15' },
    { id: 'inv-102', label: 'Editing & Citation Audit', amount: 87.50, status: 'unpaid', dueDate: '2026-06-20' },
  ],
};

const STAGES = ['Intake Received', 'Consultant Assigned', 'In Progress', 'Draft Review', 'Completed'];

const INITIAL_PAYMENT_MODES = [
  { id: 'pm-001', type: 'Bank Transfer', details: 'Acme Bank UK\nAccount: 12345678\nSort Code: 12-34-56' },
];

// ─── Helpers ───────────────────────────────────────────────────────────────

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { }
}

// ─── Provider ──────────────────────────────────────────────────────────────

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadState('as_user', null));
  const [users, setUsers] = useState(() => loadState('as_users', [CLIENT_USER, ADMIN_USER, DEMO_USER]));
  const [projects, setProjects] = useState(() => loadState('as_projects', INITIAL_PROJECTS));
  const [messages, setMessages] = useState(() => loadState('as_messages', INITIAL_MESSAGES));
  const [files, setFiles] = useState(() => loadState('as_files', INITIAL_FILES));
  const [invoices, setInvoices] = useState(() => loadState('as_invoices', INITIAL_INVOICES));
  const [paymentModes, setPaymentModes] = useState(() => loadState('as_payment_modes', INITIAL_PAYMENT_MODES));

  useEffect(() => { saveState('as_user', user); }, [user]);
  useEffect(() => { saveState('as_users', users); }, [users]);
  useEffect(() => { saveState('as_projects', projects); }, [projects]);
  useEffect(() => { saveState('as_messages', messages); }, [messages]);
  useEffect(() => { saveState('as_files', files); }, [files]);
  useEffect(() => { saveState('as_invoices', invoices); }, [invoices]);
  useEffect(() => { saveState('as_payment_modes', paymentModes); }, [paymentModes]);

  // ── Auth actions ──────────────────────────────────────────────────────────

  function signIn(email, password) {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, error: 'Invalid email or password.' };
    setUser(found);
    return { ok: true };
  }



  function signUp({ name, email, password, institution, location }) {
    if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'An account with that email already exists.' };
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      password,
      institution: institution || '',
      location: location || '',
      joined: new Date().toISOString().split('T')[0],
      role: 'client',
    };
    setUsers((prev) => [...prev, newUser]);
    setUser(newUser);
    return { ok: true };
  }

  function signOut() {
    setUser(null);
  }

  // ── Project actions ───────────────────────────────────────────────────────

  function addProject({ title, type, description, deadline }) {
    if (!user) return;
    const newProj = {
      id: `proj-${Date.now()}`,
      userId: user.id,
      title,
      type,
      description,
      deadline,
      stage: 'intake',
      stageIndex: 1,
      consultant: 'TBD — Consultant Being Matched',
      consultantAvatar: '?',
      progress: 5,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setProjects((prev) => [...prev, newProj]);
    setMessages((prev) => ({ ...prev, [newProj.id]: [] }));
    setFiles((prev) => ({ ...prev, [newProj.id]: [] }));
    setInvoices((prev) => ({ ...prev, [newProj.id]: [] }));
    return newProj;
  }

  function getUserProjects() {
    if (!user) return [];
    return projects.filter((p) => p.userId === user.id);
  }

  // ── Message actions ───────────────────────────────────────────────────────

  function sendMessage(projectId, text) {
    if (!user || !text.trim()) return;
    const newMsg = {
      id: `msg-${Date.now()}`,
      from: 'student',
      name: user.name,
      avatar: user.name.split(' ').map((n) => n[0]).join('').toUpperCase(),
      text: text.trim(),
      time: new Date().toISOString(),
    };
    setMessages((prev) => ({
      ...prev,
      [projectId]: [...(prev[projectId] || []), newMsg],
    }));

    // Simulate consultant auto-reply after 1.5s
    const proj = projects.find((p) => p.id === projectId);
    if (proj && proj.consultant !== 'TBD — Consultant Being Matched') {
      setTimeout(() => {
        const replies = [
          'Thank you for the update! I will factor that into the analysis.',
          'Understood. I will adjust the methodology notes accordingly.',
          'Great — noted. I will have a further update for you within 24 hours.',
          'Acknowledged. I have flagged this in your project file.',
          'Good point! That aligns with what I found in the preliminary review.',
        ];
        const reply = {
          id: `msg-auto-${Date.now()}`,
          from: 'consultant',
          name: proj.consultant,
          avatar: proj.consultantAvatar,
          text: replies[Math.floor(Math.random() * replies.length)],
          time: new Date().toISOString(),
        };
        setMessages((prev) => ({
          ...prev,
          [projectId]: [...(prev[projectId] || []), reply],
        }));
      }, 1500);
    }
  }

  // ── File actions ──────────────────────────────────────────────────────────

  function addFile(projectId, file) {
    const newFile = {
      id: `f-${Date.now()}`,
      name: file.name,
      size: file.size < 1024 * 1024
        ? `${(file.size / 1024).toFixed(0)} KB`
        : `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      uploadedAt: new Date().toISOString().split('T')[0],
      encrypted: true,
    };
    setFiles((prev) => ({
      ...prev,
      [projectId]: [...(prev[projectId] || []), newFile],
    }));
  }

  // ── Invoice actions ───────────────────────────────────────────────────────

  function payInvoice(projectId, invoiceId) {
    setInvoices((prev) => ({
      ...prev,
      [projectId]: (prev[projectId] || []).map((inv) =>
        inv.id === invoiceId ? { ...inv, status: 'paid' } : inv
      ),
    }));
  }

  // ── Admin actions ─────────────────────────────────────────────────────────

  function updateProject(projectId, updates) {
    if (user?.role !== 'admin') return;
    setProjects(prev => prev.map(p => (p.id === projectId ? { ...p, ...updates } : p)));
  }

  function addAdminMessage(projectId, text) {
    if (user?.role !== 'admin' || !text.trim()) return;
    const proj = projects.find((p) => p.id === projectId);
    const newMsg = {
      id: `msg-admin-${Date.now()}`,
      from: 'consultant',
      name: proj?.consultant || 'Consultant',
      avatar: proj?.consultantAvatar || 'C',
      text: text.trim(),
      time: new Date().toISOString(),
    };
    setMessages(prev => ({
      ...prev,
      [projectId]: [...(prev[projectId] || []), newMsg],
    }));
  }

  function addInvoice(projectId, label, amount, dueDate) {
    if (user?.role !== 'admin') return;
    const newInv = {
      id: `inv-${Date.now()}`,
      label,
      amount: parseFloat(amount),
      status: 'unpaid',
      dueDate,
    };
    setInvoices(prev => ({
      ...prev,
      [projectId]: [...(prev[projectId] || []), newInv],
    }));
  }

  function adminAddFile(projectId, file) {
    if (user?.role !== 'admin') return;
    const newFile = {
      id: `f-admin-${Date.now()}`,
      name: file.name,
      size: file.size < 1024 * 1024
        ? `${(file.size / 1024).toFixed(0)} KB`
        : `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      uploadedAt: new Date().toISOString().split('T')[0],
      encrypted: true,
      fromConsultant: true,
    };
    setFiles(prev => ({
      ...prev,
      [projectId]: [...(prev[projectId] || []), newFile],
    }));
  }

  function adminDeleteFile(projectId, fileId) {
    if (user?.role !== 'admin') return;
    setFiles(prev => ({
      ...prev,
      [projectId]: (prev[projectId] || []).filter(f => f.id !== fileId),
    }));
  }

  function addPaymentMode(type, details) {
    if (user?.role !== 'admin') return;
    const newMode = { id: `pm-${Date.now()}`, type, details };
    setPaymentModes(prev => [...prev, newMode]);
  }

  function deletePaymentMode(id) {
    if (user?.role !== 'admin') return;
    setPaymentModes(prev => prev.filter(m => m.id !== id));
  }

  const value = {
    user, users, signIn, signOut, signUp,
    projects, addProject, getUserProjects, STAGES,
    messages, sendMessage,
    files, addFile,
    invoices, payInvoice,
    paymentModes,
    updateProject, addAdminMessage, addInvoice, adminAddFile, adminDeleteFile,
    addPaymentMode, deletePaymentMode
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
