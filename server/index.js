import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import bcrypt from 'bcrypt';
import pool from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3001;
const serveStatic =
  process.env.NODE_ENV === 'production' || process.argv.includes('--static');

const app = express();
app.use(cors());
app.use(express.json());

// --- API Routes ---

// Auth: Sign Up
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password, institution, location } = req.body;
    
    // Check if user exists
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ ok: false, error: 'An account with that email already exists.' });
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);
    const id = `user-${Date.now()}`;
    const joined = new Date().toISOString().split('T')[0];

    await pool.query(
      'INSERT INTO users (id, name, email, password_hash, institution, location, role, joined) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, name, email, passwordHash, institution || '', location || '', 'client', joined]
    );

    const [newUser] = await pool.query('SELECT id, name, email, institution, location, role, joined FROM users WHERE id = ?', [id]);
    res.json({ ok: true, user: newUser[0] });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ ok: false, error: 'Internal server error.' });
  }
});

// Auth: Sign In
app.post('/api/auth/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({ ok: false, error: 'Invalid email or password.' });
    }

    const user = users[0];
    const match = await bcrypt.compare(password, user.password_hash);
    
    if (!match) {
      return res.status(401).json({ ok: false, error: 'Invalid email or password.' });
    }

    // Don't send the password hash back
    delete user.password_hash;
    res.json({ ok: true, user });
  } catch (error) {
    console.error('Signin error:', error);
    res.status(500).json({ ok: false, error: 'Internal server error.' });
  }
});

// Users: Get all (Admin only, simplified for now without middleware)
app.get('/api/users', async (req, res) => {
    try {
        const [users] = await pool.query('SELECT id, name, email, institution, location, role, joined FROM users');
        res.json({ ok: true, users });
    } catch (error) {
        console.error('Fetch users error:', error);
        res.status(500).json({ ok: false, error: 'Internal server error.' });
    }
});

// Projects: Get user projects
app.get('/api/projects', async (req, res) => {
  try {
    const { userId, role } = req.query;
    let query = 'SELECT * FROM projects';
    let params = [];
    
    if (role !== 'admin' && userId) {
      query += ' WHERE user_id = ?';
      params.push(userId);
    }
    
    const [projects] = await pool.query(query, params);
    res.json({ ok: true, projects });
  } catch (error) {
    console.error('Fetch projects error:', error);
    res.status(500).json({ ok: false, error: 'Internal server error.' });
  }
});

// Projects: Create
app.post('/api/projects', async (req, res) => {
  try {
    const { userId, title, type, description, deadline } = req.body;
    const id = `proj-${Date.now()}`;
    const today = new Date().toISOString().split('T')[0];

    await pool.query(
      `INSERT INTO projects 
      (id, user_id, title, type, description, deadline, stage, stage_index, consultant, consultant_avatar, progress, locked, created_at, updated_at) 
      VALUES (?, ?, ?, ?, ?, ?, 'intake', 1, 'TBD — Consultant Being Matched', '?', 5, FALSE, ?, ?)`,
      [id, userId, title, type, description, deadline, today, today]
    );

    const [newProj] = await pool.query('SELECT * FROM projects WHERE id = ?', [id]);
    res.json({ ok: true, project: newProj[0] });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ ok: false, error: 'Internal server error.' });
  }
});

// Projects: Update (Admin)
app.put('/api/projects/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const { progress, stageIndex, consultant, consultantAvatar, stage, locked, updatedAt } = req.body;
  
      await pool.query(
        `UPDATE projects SET progress = ?, stage_index = ?, consultant = ?, consultant_avatar = ?, stage = ?, locked = ?, updated_at = ? WHERE id = ?`,
        [progress, stageIndex, consultant, consultantAvatar, stage, locked, updatedAt, id]
      );
  
      res.json({ ok: true });
    } catch (error) {
      console.error('Update project error:', error);
      res.status(500).json({ ok: false, error: 'Internal server error.' });
    }
});

// Messages: Get by project
app.get('/api/messages/:projectId', async (req, res) => {
  try {
    const [messages] = await pool.query('SELECT * FROM messages WHERE project_id = ? ORDER BY created_at ASC', [req.params.projectId]);
    res.json({ ok: true, messages });
  } catch (error) {
    console.error('Fetch messages error:', error);
    res.status(500).json({ ok: false, error: 'Internal server error.' });
  }
});

// Messages: Send
app.post('/api/messages', async (req, res) => {
  try {
    const { projectId, senderRole, senderName, senderAvatar, text } = req.body;
    const id = `msg-${Date.now()}`;
    const createdAt = new Date().toISOString().slice(0, 19).replace('T', ' ');

    await pool.query(
      'INSERT INTO messages (id, project_id, sender_role, sender_name, sender_avatar, text, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, projectId, senderRole, senderName, senderAvatar, text, createdAt]
    );

    const [newMsg] = await pool.query('SELECT * FROM messages WHERE id = ?', [id]);
    res.json({ ok: true, message: newMsg[0] });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ ok: false, error: 'Internal server error.' });
  }
});

// Invoices: Get by project
app.get('/api/invoices/:projectId', async (req, res) => {
    try {
        const [invoices] = await pool.query('SELECT * FROM invoices WHERE project_id = ?', [req.params.projectId]);
        res.json({ ok: true, invoices });
    } catch (error) {
        console.error('Fetch invoices error:', error);
        res.status(500).json({ ok: false, error: 'Internal server error.' });
    }
});

// Files: Get by project
app.get('/api/files/:projectId', async (req, res) => {
    try {
        const [files] = await pool.query('SELECT * FROM file_uploads WHERE project_id = ?', [req.params.projectId]);
        // Map boolean fields back properly for frontend
        const mappedFiles = files.map(f => ({
            ...f,
            encrypted: !!f.encrypted,
            from_consultant: !!f.from_consultant
        }));
        res.json({ ok: true, files: mappedFiles });
    } catch (error) {
        console.error('Fetch files error:', error);
        res.status(500).json({ ok: false, error: 'Internal server error.' });
    }
});

// Files: Upload (Mock)
app.post('/api/files', async (req, res) => {
    try {
      const { projectId, name, size, fromConsultant } = req.body;
      const id = `f-${Date.now()}`;
      const uploadedAt = new Date().toISOString().split('T')[0];
  
      await pool.query(
        'INSERT INTO file_uploads (id, project_id, name, size, encrypted, from_consultant, uploaded_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [id, projectId, name, size, true, fromConsultant, uploadedAt]
      );
  
      const [newFile] = await pool.query('SELECT * FROM file_uploads WHERE id = ?', [id]);
      res.json({ ok: true, file: {
          ...newFile[0],
          encrypted: !!newFile[0].encrypted,
          from_consultant: !!newFile[0].from_consultant
      } });
    } catch (error) {
      console.error('Upload file error:', error);
      res.status(500).json({ ok: false, error: 'Internal server error.' });
    }
});

// Files: Delete (Admin)
app.delete('/api/files/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM file_uploads WHERE id = ?', [req.params.id]);
        res.json({ ok: true });
    } catch (error) {
        console.error('Delete file error:', error);
        res.status(500).json({ ok: false, error: 'Internal server error.' });
    }
});

// Payment Modes: Get all
app.get('/api/payment-modes', async (req, res) => {
    try {
        const [paymentModes] = await pool.query('SELECT * FROM payment_modes');
        res.json({ ok: true, paymentModes });
    } catch (error) {
        console.error('Fetch payment modes error:', error);
        res.status(500).json({ ok: false, error: 'Internal server error.' });
    }
});

// Payment Modes: Add
app.post('/api/payment-modes', async (req, res) => {
    try {
      const { type, details } = req.body;
      const id = `pm-${Date.now()}`;
  
      await pool.query(
        'INSERT INTO payment_modes (id, type, details) VALUES (?, ?, ?)',
        [id, type, details]
      );
  
      const [newPm] = await pool.query('SELECT * FROM payment_modes WHERE id = ?', [id]);
      res.json({ ok: true, paymentMode: newPm[0] });
    } catch (error) {
      console.error('Add payment mode error:', error);
      res.status(500).json({ ok: false, error: 'Internal server error.' });
    }
});

// Payment Modes: Delete
app.delete('/api/payment-modes/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM payment_modes WHERE id = ?', [req.params.id]);
        res.json({ ok: true });
    } catch (error) {
        console.error('Delete payment mode error:', error);
        res.status(500).json({ ok: false, error: 'Internal server error.' });
    }
});

/* ——— Demo API routes (optional backend hooks) ——— */
app.post('/api/contact', (req, res) => {
  console.log('[API] Contact/intake submission:', req.body);
  res.json({
    success: true,
    message: 'Thank you! Your request has been received. Our team will respond within one business day.',
  });
});

app.post('/api/brainstorm', (req, res) => {
  const { interests, discipline } = req.body;
  console.log('[API] Brainstorm:', { interests, discipline });
  res.json({ success: true, questions: [] });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'AcademiScope API' });
});

if (serveStatic) {
  const distPath = path.join(__dirname, '..', 'dist');
  if (fs.existsSync(path.join(distPath, 'index.html'))) {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log(`Serving production build from ${distPath}`);
  } else {
    console.warn('No dist/ build found. Run npm run build first.');
  }
}

app.listen(PORT, () => {
  console.log(`AcademiScope server running on http://localhost:${PORT}`);
  if (!serveStatic) {
    console.log('Dev mode: Vite client at http://localhost:5173 (proxies /api here)');
  }
});
