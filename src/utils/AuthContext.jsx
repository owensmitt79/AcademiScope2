import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);
const API_URL = 'http://localhost:3001/api';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('as_user')) || null; } catch { return null; }
  });
  
  // Keep these arrays for immediate UI rendering before fetch completes
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState({});
  const [files, setFiles] = useState({});
  const [invoices, setInvoices] = useState({});
  const [paymentModes, setPaymentModes] = useState([]);

  // Fetch data from MySQL when user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('as_user', JSON.stringify(user));
      
      // If admin, fetch all users
      if (user.role === 'admin') {
        fetch(`${API_URL}/users`)
          .then(res => res.json())
          .then(data => { if (data.ok) setUsers(data.users); })
          .catch(err => console.error(err));
      }

      // Fetch projects
      fetch(`${API_URL}/projects?userId=${user.id}&role=${user.role}`)
        .then(res => res.json())
        .then(data => {
          if (data.ok) {
            setProjects(data.projects);
            // Fetch messages, files, invoices for each project
            data.projects.forEach(p => {
              fetch(`${API_URL}/messages/${p.id}`).then(res => res.json()).then(d => { if (d.ok) setMessages(prev => ({ ...prev, [p.id]: d.messages })); });
              fetch(`${API_URL}/files/${p.id}`).then(res => res.json()).then(d => { if (d.ok) setFiles(prev => ({ ...prev, [p.id]: d.files })); });
              fetch(`${API_URL}/invoices/${p.id}`).then(res => res.json()).then(d => { if (d.ok) setInvoices(prev => ({ ...prev, [p.id]: d.invoices })); });
            });
          }
        })
        .catch(err => console.error(err));
    } else {
      localStorage.removeItem('as_user');
      setProjects([]);
      setMessages({});
      setFiles({});
      setInvoices({});
    }

    // Always fetch payment modes
    fetch(`${API_URL}/payment-modes`)
      .then(res => res.json())
      .then(data => { if (data.ok) setPaymentModes(data.paymentModes); })
      .catch(err => console.error(err));

  }, [user]);

  // ── Auth actions ──────────────────────────────────────────────────────────

  async function signIn(email, password) {
    try {
      const res = await fetch(`${API_URL}/auth/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.ok) {
        setUser(data.user);
        return { ok: true };
      }
      return { ok: false, error: data.error };
    } catch (e) {
      return { ok: false, error: 'Network error. Please try again.' };
    }
  }

  async function signUp({ name, email, password, institution, location }) {
    try {
      const res = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, institution, location })
      });
      const data = await res.json();
      if (data.ok) {
        setUser(data.user);
        return { ok: true };
      }
      return { ok: false, error: data.error };
    } catch (e) {
      return { ok: false, error: 'Network error. Please try again.' };
    }
  }

  function signOut() {
    setUser(null);
  }

  // ── Project actions ───────────────────────────────────────────────────────

  async function addProject({ title, type, description, deadline }) {
    if (!user) return;
    try {
      const res = await fetch(`${API_URL}/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, title, type, description, deadline })
      });
      const data = await res.json();
      if (data.ok) {
        setProjects(prev => [...prev, data.project]);
        setMessages(prev => ({ ...prev, [data.project.id]: [] }));
        setFiles(prev => ({ ...prev, [data.project.id]: [] }));
        setInvoices(prev => ({ ...prev, [data.project.id]: [] }));
        return data.project;
      }
    } catch (e) {
      console.error(e);
    }
  }

  function getUserProjects() {
    if (!user) return [];
    if (user.role === 'admin') return projects;
    return projects.filter((p) => p.user_id === user.id);
  }

  // Admin update
  async function adminUpdateProject(projectId, updates) {
    try {
      const res = await fetch(`${API_URL}/projects/${projectId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      const data = await res.json();
      if (data.ok) {
        setProjects(prev => prev.map(p => p.id === projectId ? { ...p, ...updates } : p));
      }
    } catch (e) {
      console.error(e);
    }
  }

  // ── Messaging ─────────────────────────────────────────────────────────────

  async function sendMessage(projectId, text) {
    if (!user) return;
    const senderRole = user.role === 'admin' ? 'consultant' : 'student';
    const senderName = user.role === 'admin' ? 'AcademiScope Admin' : user.name;
    const senderAvatar = user.role === 'admin' ? 'AD' : user.name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase();

    try {
      const res = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId, senderRole, senderName, senderAvatar, text })
      });
      const data = await res.json();
      if (data.ok) {
        setMessages(prev => {
          const arr = prev[projectId] || [];
          return { ...prev, [projectId]: [...arr, data.message] };
        });
      }
    } catch (e) {
      console.error(e);
    }
  }

  // ── File actions ──────────────────────────────────────────────────────────

  async function uploadFile(projectId, fileObj) {
    if (!user) return;
    try {
      const res = await fetch(`${API_URL}/files`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId,
          name: fileObj.name,
          size: fileObj.size,
          fromConsultant: user.role === 'admin'
        })
      });
      const data = await res.json();
      if (data.ok) {
        setFiles(prev => {
          const arr = prev[projectId] || [];
          return { ...prev, [projectId]: [...arr, data.file] };
        });
      }
    } catch (e) {
      console.error(e);
    }
  }

  async function adminDeleteFile(projectId, fileId) {
    try {
      const res = await fetch(`${API_URL}/files/${fileId}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.ok) {
        setFiles(prev => {
          const arr = prev[projectId] || [];
          return { ...prev, [projectId]: arr.filter(f => f.id !== fileId) };
        });
      }
    } catch (e) {
      console.error(e);
    }
  }

  // ── Payment Modes (Admin only for updating) ────────────────────────────────

  async function addPaymentMode(type, details) {
    try {
      const res = await fetch(`${API_URL}/payment-modes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, details })
      });
      const data = await res.json();
      if (data.ok) {
        setPaymentModes(prev => [...prev, data.paymentMode]);
      }
    } catch (e) {
      console.error(e);
    }
  }

  async function deletePaymentMode(id) {
    try {
      const res = await fetch(`${API_URL}/payment-modes/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.ok) {
        setPaymentModes(prev => prev.filter(pm => pm.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  }

  const value = {
    user,
    users,
    projects,
    messages,
    files,
    invoices,
    paymentModes,
    signIn,
    signUp,
    signOut,
    addProject,
    getUserProjects,
    sendMessage,
    uploadFile,
    adminUpdateProject,
    adminDeleteFile,
    addPaymentMode,
    deletePaymentMode,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
