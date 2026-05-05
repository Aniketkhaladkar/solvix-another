const express = require('express');
const path = require('path');
const fs = require('fs');
try { require('dotenv').config(); } catch (_) { /* dotenv optional */ }

let nodemailer = null;
try { nodemailer = require('nodemailer'); } catch (_) { /* email disabled */ }

const app = express();
const PORT = process.env.PORT || 3000;

// Email transporter — only initialised if SMTP credentials are present in env
let mailer = null;
const SMTP_USER = process.env.SMTP_USER || process.env.GMAIL_USER;
const SMTP_PASS = process.env.SMTP_PASS || process.env.GMAIL_PASS;
const NOTIFY_TO = process.env.NOTIFY_TO || SMTP_USER || 'solvixstrategies@gmail.com';

if (nodemailer && SMTP_USER && SMTP_PASS) {
  mailer = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });
  console.log(`📧 Email notifications enabled — sending to ${NOTIFY_TO}`);
} else {
  console.log('📧 Email disabled — set SMTP_USER + SMTP_PASS in .env to enable');
}

// Limit JSON body size to prevent abuse
app.use(express.json({ limit: '10kb' }));

// Block sensitive paths FIRST — before any static file serving
app.use('/node_modules', (req, res) => res.status(403).json({ error: 'Forbidden' }));
app.use('/data', (req, res, next) => {
  // Allow /api/contact POST to work, block direct /data access
  res.status(403).json({ error: 'Forbidden' });
});
app.use('/package.json', (req, res) => res.status(403).json({ error: 'Forbidden' }));
app.use('/package-lock.json', (req, res) => res.status(403).json({ error: 'Forbidden' }));
app.use('/server.js', (req, res) => res.status(403).json({ error: 'Forbidden' }));

// Serve only specific public directories — NOT the entire root
app.use('/css', express.static(path.join(__dirname, 'css'), { maxAge: '7d' }));
app.use('/js', express.static(path.join(__dirname, 'js'), { maxAge: '7d' }));
app.use('/pages', express.static(path.join(__dirname, 'pages'), { maxAge: '7d' }));

// Serve root-level static files (index.html, favicon, logo) with explicit allowlist
app.use(express.static(__dirname, {
  maxAge: '7d',
  dotfiles: 'deny',
  index: ['index.html'],
  setHeaders: (res, filePath) => {
    // Extra guard: block anything that slips through from sensitive dirs
    if (filePath.includes('node_modules') || filePath.includes('data')) {
      res.status(403);
      res.end();
    }
  }
}));

// Ensure data directory exists for storing contacts
const DATA_DIR = path.join(__dirname, 'data');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(CONTACTS_FILE)) fs.writeFileSync(CONTACTS_FILE, '[]');

// Simple write lock to prevent concurrent file corruption
let isWriting = false;

// Contact form endpoint — saves to file so submissions persist across restarts
app.post('/api/contact', async (req, res) => {
  const { first_name, last_name, email, phone, service, message } = req.body;

  // Validate required fields (matches client-side validation)
  if (!first_name || !last_name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields (first_name, last_name, email, message)' });
  }

  // Validate email format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  // Enforce field length limits
  if (first_name.length > 100 || last_name.length > 100 || email.length > 254 || message.length > 5000) {
    return res.status(400).json({ error: 'Field length exceeds limit' });
  }

  // Wait for any in-progress write to finish
  if (isWriting) {
    await new Promise(resolve => setTimeout(resolve, 100));
    if (isWriting) {
      return res.status(503).json({ error: 'Server busy — please try again' });
    }
  }

  const cleaned = {
    first_name: first_name.trim(),
    last_name: last_name.trim(),
    email: email.trim(),
    phone: (phone || '').trim(),
    service: (service || '').trim(),
    message: message.trim(),
    date: new Date().toISOString()
  };

  try {
    isWriting = true;
    const contacts = JSON.parse(fs.readFileSync(CONTACTS_FILE, 'utf-8'));
    contacts.push(cleaned);
    fs.writeFileSync(CONTACTS_FILE, JSON.stringify(contacts, null, 2));
    isWriting = false;
    console.log(`New contact: ${cleaned.first_name} ${cleaned.last_name} <${cleaned.email}>`);

    // Fire-and-forget email notification — don't block the response on it
    if (mailer) {
      const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
      const html = `
        <h2 style="font-family:Arial,sans-serif;color:#253B57;margin:0 0 1rem">New contact from Solvix Strategies website</h2>
        <table style="font-family:Arial,sans-serif;border-collapse:collapse;font-size:14px;color:#1A2A3F">
          <tr><td style="padding:6px 12px;color:#6B7A8F;text-transform:uppercase;font-size:11px;letter-spacing:.1em">Name</td><td style="padding:6px 12px;font-weight:600">${esc(cleaned.first_name)} ${esc(cleaned.last_name)}</td></tr>
          <tr><td style="padding:6px 12px;color:#6B7A8F;text-transform:uppercase;font-size:11px;letter-spacing:.1em">Email</td><td style="padding:6px 12px"><a href="mailto:${esc(cleaned.email)}">${esc(cleaned.email)}</a></td></tr>
          <tr><td style="padding:6px 12px;color:#6B7A8F;text-transform:uppercase;font-size:11px;letter-spacing:.1em">Phone</td><td style="padding:6px 12px">${esc(cleaned.phone) || '<em style="color:#999">not given</em>'}</td></tr>
          <tr><td style="padding:6px 12px;color:#6B7A8F;text-transform:uppercase;font-size:11px;letter-spacing:.1em">Subject</td><td style="padding:6px 12px">${esc(cleaned.service) || 'General Inquiry'}</td></tr>
          <tr><td style="padding:6px 12px;color:#6B7A8F;text-transform:uppercase;font-size:11px;letter-spacing:.1em">Date</td><td style="padding:6px 12px">${esc(cleaned.date)}</td></tr>
        </table>
        <h3 style="font-family:Arial,sans-serif;color:#253B57;margin:1.5rem 0 .5rem">Message</h3>
        <div style="font-family:Arial,sans-serif;background:#F7F4F1;padding:1rem;border-left:3px solid #E5AD92;font-size:14px;color:#1A2A3F;white-space:pre-wrap;line-height:1.6">${esc(cleaned.message)}</div>
        <p style="font-family:Arial,sans-serif;color:#6B7A8F;font-size:12px;margin-top:2rem">Reply directly to this email to respond — the sender's address is set as the Reply-To.</p>
      `;
      mailer.sendMail({
        from: `"Solvix Website" <${SMTP_USER}>`,
        to: NOTIFY_TO,
        replyTo: `"${cleaned.first_name} ${cleaned.last_name}" <${cleaned.email}>`,
        subject: `New contact: ${cleaned.first_name} ${cleaned.last_name} — ${cleaned.service || 'General Inquiry'}`,
        html
      }).then(() => {
        console.log(`  ↳ email sent to ${NOTIFY_TO}`);
      }).catch(err => {
        console.error('  ↳ email failed:', err.message);
      });
    }

    res.json({ success: true });
  } catch (err) {
    isWriting = false;
    console.error('Error saving contact:', err.message);
    res.status(500).json({ error: 'Server error — please try again' });
  }
});

app.listen(PORT, () => console.log(`\n  Solvix Strategies running at http://localhost:${PORT}\n`));
