import { NextResponse } from 'next/server';

const readEnv = (...names: string[]) => names.map((name) => process.env[name]).find(Boolean);

export async function POST(request: Request) {
  try {
    const serviceId = readEnv('EMAILJS_SERVICE_ID', 'NEXT_PUBLIC_EMAILJS_SERVICE_ID', 'SERVICE_ID');
    const templateId = readEnv('EMAILJS_TEMPLATE_ID', 'NEXT_PUBLIC_EMAILJS_TEMPLATE_ID', 'TEMPLATE_ID');
    const publicKey = readEnv(
      'EMAILJS_PUBLIC_KEY',
      'NEXT_PUBLIC_EMAILJS_PUBLIC_KEY',
      'EMAILJS_PUBLIC_API_KEY',
      'NEXT_PUBLIC_EMAILJS_PUBLIC_API_KEY',
      'PUBLIC_API_KEY'
    );

    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS configuration is incomplete.');
      return NextResponse.json({ error: 'Contact service is not configured.' }, { status: 500 });
    }

    const { name, email, subject, message } = await request.json();
    if (![name, email, subject, message].every((value) => typeof value === 'string' && value.trim())) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const emailJsResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
          from_name: name.trim(),
          name: name.trim(),
          from_email: email.trim(),
          email: email.trim(),
          reply_to: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        },
      }),
    });

    if (!emailJsResponse.ok) {
      const detail = await emailJsResponse.text();
      console.error('EmailJS rejected the message:', detail);
      return NextResponse.json({ error: 'Unable to send your message right now.' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'Unable to send your message right now.' }, { status: 500 });
  }
}
