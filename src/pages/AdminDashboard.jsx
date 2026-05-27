import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../utils/AuthContext';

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

export default function AdminDashboard() {
  const { 
    user, signOut, projects, users, STAGES, updateProject, 
    messages, addAdminMessage, files, adminAddFile, adminDeleteFile,
    invoices, addInvoice, paymentModes, addPaymentMode, deletePaymentMode 
  } = useAuth();
  
  const [activeView, setActiveView] = useState('projects'); // 'projects', 'students', 'billing'
  const [activeId, setActiveId] = useState(projects[0]?.id || null);
  const [activeStudentId, setActiveStudentId] = useState(null);
  const activeProj = projects.find(p => p.id === activeId);
  const activeClient = users.find(u => u.id === activeProj?.userId);

  // Form states for active project edits
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(1);
  const [consultant, setConsultant] = useState('');
  const [locked, setLocked] = useState(false);
  const [chatText, setChatText] = useState('');
  
  // Invoice form state
  const [invLabel, setInvLabel] = useState('');
  const [invAmount, setInvAmount] = useState('');
  const [invDue, setInvDue] = useState('');

  // Payment Mode state
  const [pmType, setPmType] = useState('Bank Transfer');
  const [pmDetails, setPmDetails] = useState('');

  const fileInputRef = useRef(null);
  const chatBottomRef = useRef(null);

  // Sync edit form with active project
  useEffect(() => {
    if (activeProj) {
      setProgress(activeProj.progress);
      setStageIndex(activeProj.stageIndex);
      setConsultant(activeProj.consultant === 'TBD — Consultant Being Matched' ? '' : activeProj.consultant);
      setLocked(!!activeProj.locked);
    }
  }, [activeProj]);

  // Auto-scroll chat
  const msgs = messages[activeId] || [];
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs.length, activeId]);

  function handleUpdateProject(e) {
    e.preventDefault();
    updateProject(activeId, {
      progress: parseInt(progress),
      stageIndex: parseInt(stageIndex),
      stage: STAGES[stageIndex - 1]?.toLowerCase() || 'unknown',
      consultant: consultant.trim() || 'TBD — Consultant Being Matched',
      consultantAvatar: consultant.trim() ? consultant.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2) : '?',
      locked,
      updatedAt: new Date().toISOString().split('T')[0],
    });
    alert('Project details updated successfully!');
  }

  function handleSendChat(e) {
    e.preventDefault();
    if (!chatText.trim()) return;
    addAdminMessage(activeId, chatText);
    setChatText('');
  }

  function handleCreateInvoice(e) {
    e.preventDefault();
    if (!invLabel || !invAmount || !invDue) return;
    addInvoice(activeId, invLabel, invAmount, invDue);
    setInvLabel('');
    setInvAmount('');
    setInvDue('');
  }

  function handleUploadFile(e) {
    const fileList = e.target.files;
    if (!fileList?.length) return;
    Array.from(fileList).forEach(f => adminAddFile(activeId, f));
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function handleAddPaymentMode(e) {
    e.preventDefault();
    if (!pmType || !pmDetails) return;
    addPaymentMode(pmType, pmDetails);
    setPmDetails('');
  }

  function formatTime(iso) {
    try {
      return new Date(iso).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch { return ''; }
  }

  const projFiles = files[activeId] || [];
  const projInvoices = invoices[activeId] || [];

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-logo-mark">●</span> Admin Control
        </div>
        
        <div className="admin-user-info">
          <Avatar initials="AD" size={40} color="#3182ce" />
          <div>
            <strong>{user.name}</strong>
            <small>System Administrator</small>
          </div>
        </div>

        <div className="admin-sidebar-scroll">
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            <button className={`admin-btn admin-btn--sm ${activeView === 'projects' ? 'admin-btn--primary' : ''}`} onClick={() => setActiveView('projects')}>Projects</button>
            <button className={`admin-btn admin-btn--sm ${activeView === 'students' ? 'admin-btn--primary' : ''}`} onClick={() => setActiveView('students')}>Students</button>
            <button className={`admin-btn admin-btn--sm ${activeView === 'billing' ? 'admin-btn--primary' : ''}`} onClick={() => setActiveView('billing')}>Billing</button>
          </div>

          {activeView === 'projects' && (
            <>
              <p className="admin-section-label">All Active Projects ({projects.length})</p>
              <div className="admin-project-list">
                {projects.map(p => {
                  const client = users.find(u => u.id === p.userId);
                  return (
                    <button 
                      key={p.id} 
                      className={`admin-project-item${activeId === p.id ? ' active' : ''}`}
                      onClick={() => { setActiveId(p.id); setActiveView('projects'); }}
                    >
                      <span className="admin-project-item__title">{p.title}</span>
                      <span className="admin-project-item__client">{client?.name || 'Unknown Client'}</span>
                      <div className="admin-project-item__meta">
                        <span className="admin-badge">{p.progress}%</span>
                        <span className="admin-badge admin-badge--stage">{STAGES[p.stageIndex - 1]}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </>
          )}

          {activeView === 'students' && (
            <>
              <p className="admin-section-label">Registered Students ({users.filter(u => u.role !== 'admin').length})</p>
              <div className="admin-project-list">
                {users.filter(u => u.role !== 'admin').map(u => (
                  <button 
                    key={u.id} 
                    className={`admin-project-item${activeStudentId === u.id ? ' active' : ''}`}
                    onClick={() => { setActiveStudentId(u.id); setActiveView('students'); }}
                  >
                    <span className="admin-project-item__title">{u.name}</span>
                    <span className="admin-project-item__client">{u.email}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        
        <button className="admin-signout" onClick={signOut}>Sign Out</button>
      </aside>

      <main className="admin-main">
        {activeView === 'billing' ? (
          <div className="admin-workspace">
            <header className="admin-workspace-header">
              <h2>Billing Settings & Payment Modes</h2>
            </header>
            <div className="admin-card" style={{ maxWidth: '600px' }}>
              <h3>Current Payment Modes</h3>
              {paymentModes.length === 0 ? <p className="admin-empty">No payment modes configured.</p> : null}
              <div className="admin-list">
                {paymentModes.map(pm => (
                  <div key={pm.id} className="admin-list-item" style={{ alignItems: 'flex-start' }}>
                    <div>
                      <strong>{pm.type}</strong>
                      <pre style={{ marginTop: '0.5rem', background: '#f7fafc', padding: '0.5rem', borderRadius: '4px', fontSize: '0.85rem' }}>{pm.details}</pre>
                    </div>
                    <button className="admin-btn admin-btn--sm" style={{ background: '#e53e3e', color: '#fff' }} onClick={() => deletePaymentMode(pm.id)}>Remove</button>
                  </div>
                ))}
              </div>
              <hr className="admin-divider" />
              <h3>Add Payment Mode</h3>
              <form className="admin-form" onSubmit={handleAddPaymentMode}>
                <div className="admin-field">
                  <label>Type</label>
                  <select value={pmType} onChange={e=>setPmType(e.target.value)}>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="PayPal">PayPal</option>
                    <option value="Crypto">Crypto</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="admin-field">
                  <label>Payment Instructions / Details</label>
                  <textarea rows={4} value={pmDetails} onChange={e=>setPmDetails(e.target.value)} placeholder="Enter account numbers, links, or instructions here..." required />
                </div>
                <button type="submit" className="admin-btn admin-btn--primary">Add Payment Mode</button>
              </form>
            </div>
          </div>
        ) : activeView === 'students' && activeStudentId ? (
          <div className="admin-workspace">
            <header className="admin-workspace-header">
              <div>
                <h2>{users.find(u => u.id === activeStudentId)?.name}</h2>
                <p>Email: <strong>{users.find(u => u.id === activeStudentId)?.email}</strong></p>
              </div>
            </header>
            <div className="admin-card">
              <h3>Student Projects</h3>
              <div className="admin-list">
                {projects.filter(p => p.userId === activeStudentId).map(p => (
                  <div key={p.id} className="admin-list-item">
                    <div>
                      <strong>{p.title}</strong>
                      <small>Status: {STAGES[p.stageIndex - 1]}</small>
                    </div>
                    <button className="admin-btn admin-btn--sm" onClick={() => { setActiveId(p.id); setActiveView('projects'); }}>View Conversation</button>
                  </div>
                ))}
                {projects.filter(p => p.userId === activeStudentId).length === 0 && <p className="admin-empty">No projects found for this student.</p>}
              </div>
            </div>
          </div>
        ) : activeView === 'projects' && activeProj ? (
          <div className="admin-workspace">
            <header className="admin-workspace-header">
              <div>
                <h2>{activeProj.title}</h2>
                <p>Client: <strong>{activeClient?.name}</strong> ({activeClient?.email})</p>
              </div>
              <div className="admin-workspace-actions">
                <span className="admin-badge admin-badge--lg">Due: {activeProj.deadline}</span>
              </div>
            </header>

            <div className="admin-grid">
              {/* Controls Column */}
              <div className="admin-col">
                <div className="admin-card">
                  <h3>Project Controls</h3>
                  <form className="admin-form" onSubmit={handleUpdateProject}>
                    <div className="admin-field">
                      <label>Progress ({progress}%)</label>
                      <input 
                        type="range" 
                        min="0" max="100" step="5"
                        value={progress} 
                        onChange={e => setProgress(e.target.value)}
                      />
                    </div>
                    <div className="admin-field">
                      <label>Current Stage</label>
                      <select value={stageIndex} onChange={e => setStageIndex(e.target.value)}>
                        {STAGES.map((s, i) => (
                          <option key={s} value={i + 1}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div className="admin-field">
                      <label>Assigned Consultant</label>
                      <input 
                        type="text" 
                        value={consultant} 
                        onChange={e => setConsultant(e.target.value)} 
                        placeholder="e.g. Dr. Jane Smith"
                      />
                    </div>
                    <div className="admin-field" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <input 
                        type="checkbox" 
                        id="admin-lock-proj"
                        checked={locked}
                        onChange={e => setLocked(e.target.checked)}
                        style={{ width: 'auto', margin: 0 }}
                      />
                      <label htmlFor="admin-lock-proj" style={{ margin: 0, color: '#e53e3e', fontWeight: 'bold' }}>Lock Project (Pending Payment)</label>
                    </div>
                    <button type="submit" className="admin-btn admin-btn--primary">Update Frontend</button>
                  </form>
                </div>

                <div className="admin-card">
                  <h3>Invoices & Billing</h3>
                  <div className="admin-list admin-list--sm">
                    {projInvoices.length === 0 ? <p className="admin-empty">No invoices.</p> : null}
                    {projInvoices.map(inv => (
                      <div key={inv.id} className="admin-list-item">
                        <div>
                          <strong>{inv.label}</strong>
                          <small>Due: {inv.dueDate}</small>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <strong>£{inv.amount.toFixed(2)}</strong>
                          <span className={`admin-status-dot admin-status-dot--${inv.status}`}>{inv.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <hr className="admin-divider" />
                  <h4>Create New Invoice</h4>
                  <form className="admin-form" onSubmit={handleCreateInvoice}>
                    <div className="admin-field">
                      <input type="text" placeholder="Line item (e.g. Final Edit)" value={invLabel} onChange={e=>setInvLabel(e.target.value)} required />
                    </div>
                    <div className="admin-form-row">
                      <input type="number" step="0.01" placeholder="Amount (£)" value={invAmount} onChange={e=>setInvAmount(e.target.value)} required />
                      <input type="date" value={invDue} onChange={e=>setInvDue(e.target.value)} required />
                    </div>
                    <button type="submit" className="admin-btn">Generate Invoice</button>
                  </form>
                </div>
              </div>

              {/* Comm Column */}
              <div className="admin-col">
                <div className="admin-card admin-card--chat">
                  <h3>Client Communication</h3>
                  <div className="admin-chat-view">
                    {msgs.length === 0 && <p className="admin-empty">No messages yet.</p>}
                    {msgs.map(m => (
                      <div key={m.id} className={`admin-msg${m.from === 'consultant' ? ' admin-msg--own' : ''}`}>
                        <div className="admin-msg__bubble">
                          <strong>{m.name}</strong>
                          <p>{m.text}</p>
                          <small>{formatTime(m.time)}</small>
                        </div>
                      </div>
                    ))}
                    <div ref={chatBottomRef} />
                  </div>
                  <form className="admin-chat-input" onSubmit={handleSendChat}>
                    <input 
                      type="text" 
                      placeholder={`Message ${activeClient?.name}...`}
                      value={chatText}
                      onChange={e=>setChatText(e.target.value)}
                    />
                    <button type="submit" className="admin-btn admin-btn--primary">Send</button>
                  </form>
                </div>

                <div className="admin-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h3 style={{ margin: 0 }}>File Center</h3>
                    <button className="admin-btn admin-btn--sm" onClick={() => fileInputRef.current?.click()}>
                      + Upload File
                    </button>
                    <input type="file" ref={fileInputRef} style={{ display: 'none' }} multiple onChange={handleUploadFile} />
                  </div>
                  <div className="admin-list admin-list--sm">
                    {projFiles.length === 0 ? <p className="admin-empty">No files.</p> : null}
                    {projFiles.map(f => (
                      <div key={f.id} className="admin-list-item">
                        <div>
                          <strong>{f.name}</strong>
                          <small>Uploaded: {f.uploadedAt}</small>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span className="admin-badge">{f.fromConsultant ? 'Admin' : 'Client'}</span>
                          <button className="admin-btn admin-btn--sm" style={{ padding: '0.2rem 0.5rem' }} onClick={() => adminDeleteFile(activeId, f.id)}>Delete</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="admin-empty-state">
            <h2>Select an item from the sidebar</h2>
          </div>
        )}
      </main>
    </div>
  );
}
