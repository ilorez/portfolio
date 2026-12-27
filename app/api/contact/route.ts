import nodemailer from 'nodemailer';

const clean = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return Response.json({ error: 'Invalid request.' }, { status: 400 });
  if (body.website) return Response.json({ success: true }); // honeypot

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const subject = clean(body.subject, 150) || 'Message from portfolio';
  const message = clean(body.message, 5000);
  if (!name || !message || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return Response.json({ error: 'Name, a valid email, and a message are required.' }, { status: 400 });
  }

  const { CONTACT_TO_EMAIL, SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  if (!CONTACT_TO_EMAIL || !SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return Response.json({ error: 'The contact form is not configured.' }, { status: 503 });
  }

  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT) || 587,
        secure: SMTP_SECURE === 'true',
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      })
      .sendMail({
        from: SMTP_FROM || SMTP_USER,
        to: CONTACT_TO_EMAIL,
        replyTo: email,
        subject,
        text: `${message}\n\n---\nFrom: ${name}\nReply-To: ${email}`,
      });
    return Response.json({ success: true });
  } catch (err) {
    console.error('Contact form error:', err);
    return Response.json({ error: 'Failed to send message.' }, { status: 500 });
  }
}
