import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { render } from '@react-email/render';
import { WelcomeEmail } from '@/src/components/emails/WelcomeEmail';
import { LoginNotificationEmail } from '@/src/components/emails/LoginNotificationEmail';
import { PasswordResetEmail } from '@/src/components/emails/PasswordResetEmail';
import { BroadcastEmail } from '@/src/components/emails/BroadcastEmail';
import { OrderStatusUpdateEmail } from '@/src/components/emails/OrderStatusUpdateEmail';
import { ProductDeliveryEmail } from '@/src/components/emails/ProductDeliveryEmail';
import { OrderConfirmationEmail } from '@/src/components/emails/OrderConfirmationEmail';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST,
  port: Number(process.env.EMAIL_SERVER_PORT),
  secure: process.env.SMTP_SECURE === 'TLS' ? false : true,
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

export async function POST(request: NextRequest) {
  try {
    const { to, subject, type, data } = await request.json();

    let reactComponent;
    if (type === 'welcome') {
      reactComponent = WelcomeEmail({ name: data.name });
    } else if (type === 'login-notification') {
      reactComponent = LoginNotificationEmail({ name: data.name, email: data.email, loginTime: data.loginTime });
    } else if (type === 'password-reset') {
      reactComponent = PasswordResetEmail({ resetLink: data.resetLink, expires: data.expires });
    } else if (type === 'broadcast') {
      reactComponent = BroadcastEmail({ subject: data.subject, message: data.message });
    } else if (type === 'order-status-update') {
      reactComponent = OrderStatusUpdateEmail({ order: data.order, userName: data.userName, status: data.status, message: data.message });
    } else if (type === 'order-confirmation') {
      reactComponent = OrderConfirmationEmail({ order: data.order, userName: data.userName });
    } else if (type === 'product-delivery') {
      reactComponent = ProductDeliveryEmail({ item: data.item, recipientEmail: data.recipientEmail });
    } else {
      return NextResponse.json({ error: 'Invalid email type' }, { status: 400 });
    }

    const html = await render(reactComponent);

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${to}`);
    return NextResponse.json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
