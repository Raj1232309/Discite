import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const data = await request.formData();
    const name = data.get('name');
    const email = data.get('email');
    const subject = data.get('subject');
    const message = data.get('message');

    // Simulate an email being sent
    console.log(`[Email Sent] To: discitelearnAI@gmail.com | From: \${name} (\${email}) | Subject: \${subject} | Message: \${message}`);
    
    // In a real application, you would integrate Resend, SendGrid, or Nodemailer here.
    return NextResponse.json({ success: true, message: 'Message sent successfully.' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
