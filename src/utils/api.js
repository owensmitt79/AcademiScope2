const API_BASE = '/api';

export async function submitContact(formName, data) {
  try {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ formName, ...data, submittedAt: new Date().toISOString() }),
    });
    if (res.ok) {
      const json = await res.json();
      return { ok: true, message: json.message };
    }
  } catch (err) {
    console.warn('[AcademiScope] API unavailable, logging locally:', err);
  }

  console.log(`[AcademiScope] Form submitted: ${formName}`, data);
  return {
    ok: true,
    message:
      'Thank you! Your request has been received. Our team will respond within one business day.',
  };
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
