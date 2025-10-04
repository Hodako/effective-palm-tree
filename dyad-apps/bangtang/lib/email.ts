import React from 'react';

interface SendEmailParams {
  to: string;
  subject: string;
  type: string;
  react?: React.ReactElement;
  data?: any;
}

export async function sendEmail({ to, subject, type, react, data }: SendEmailParams) {
  try {
    const body: any = {
      to,
      subject,
      type,
      data: data || {},
    };

    if (react) {
      const { render } = await import('@react-email/render');
      body.data.html = render(react);
    }

    // Use full domain URL for server-side fetch calls
    // Prioritize localhost for development
    let baseUrl = process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : (process.env.DOMAIN || process.env.NEXTAUTH_URL || 'http://localhost:3000');

    // Ensure the URL has a protocol
    if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
      baseUrl = `https://${baseUrl}`;
    }

    const response = await fetch(`${baseUrl}/api/send-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Email sending failed:', errorData);
      throw new Error('Failed to send email');
    }

    const result = await response.json();
    console.log('Email sent:', result);
    return result;
  } catch (error) {
    console.error('Error in sendEmail:', error);
    throw error;
  }
}
