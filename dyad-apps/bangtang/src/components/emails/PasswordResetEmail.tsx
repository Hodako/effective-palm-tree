import React from 'react';

interface PasswordResetEmailProps {
  resetLink: string;
  expires: string;
}

export const PasswordResetEmail: React.FC<PasswordResetEmailProps> = ({ resetLink, expires }) => {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Password Reset Request - Banglapremium</title>
      </head>
      <body style={{ margin: '0', padding: '0', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", backgroundColor: '#f4f4f4' }}>
        <table width="100%" cellPadding="0" cellSpacing="0" style={{ backgroundColor: '#f4f4f4', padding: '20px 0' }}>
          <tr>
            <td align="center">
              <table width="600" cellPadding="0" cellSpacing="0" style={{ backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                <tr>
                  <td style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '40px 30px', textAlign: 'center' }}>
                    <h1 style={{ margin: '0', color: '#ffffff', fontSize: '32px', fontWeight: '700' }}>Banglapremium</h1>
                    <p style={{ margin: '10px 0 0 0', color: '#e0e7ff', fontSize: '14px' }}>Your Premium Digital Subscription Platform</p>
                  </td>
                </tr>
                <tr>
                  <td align="center" style={{ padding: '40px 30px 20px 30px' }}>
                    <div style={{ width: '80px', height: '80px', backgroundColor: '#fbbf24', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                      </svg>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '0 40px 30px 40px' }}>
                    <h2 style={{ color: '#1f2937', fontSize: '26px', margin: '0 0 15px 0', textAlign: 'center' }}>Password Reset Request</h2>
                    <p style={{ color: '#6b7280', fontSize: '16px', lineHeight: '1.6', margin: '0 0 20px 0', textAlign: 'center' }}>
                      We received a request to reset your password for your Banglapremium account.
                    </p>
                    <div style={{ backgroundColor: '#fef3c7', borderLeft: '4px solid #fbbf24', padding: '20px', margin: '25px 0', borderRadius: '4px' }}>
                      <p style={{ margin: '0', color: '#92400e', fontSize: '14px', lineHeight: '1.6' }}>
                        <strong style={{ color: '#78350f' }}>⚠️ Security Notice:</strong><br />
                        If you didn't request this password reset, please ignore this email. Your password will remain unchanged.
                      </p>
                    </div>
                    <p style={{ color: '#374151', fontSize: '15px', lineHeight: '1.6', margin: '20px 0' }}>
                      To reset your password, click the button below. This link will expire in <strong>1 hour</strong> for security purposes.
                    </p>
                    <div style={{ textAlign: 'center', margin: '35px 0' }}>
                      <a href={resetLink} style={{ display: 'inline-block', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#ffffff', textDecoration: 'none', padding: '16px 50px', borderRadius: '6px', fontWeight: '600', fontSize: '16px', boxShadow: '0 4px 6px rgba(102, 126, 234, 0.3)' }}>Reset My Password</a>
                    </div>
                    <div style={{ backgroundColor: '#f9fafb', padding: '20px', borderRadius: '6px', margin: '25px 0' }}>
                      <p style={{ margin: '0 0 10px 0', color: '#4b5563', fontSize: '13px', fontWeight: '600' }}>
                        Button not working? Copy and paste this link into your browser:
                      </p>
                      <p style={{ margin: '0', color: '#667eea', fontSize: '13px', wordBreak: 'break-all', lineHeight: '1.5' }}>
                        {resetLink}
                      </p>
                    </div>
                    <p style={{ color: '#9ca3af', fontSize: '13px', textAlign: 'center', margin: '25px 0 0 0', fontStyle: 'italic' }}>
                      This password reset link will expire on {expires}
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style={{ backgroundColor: '#f9fafb', padding: '30px 40px', textAlign: 'center' }}>
                    <p style={{ margin: '0', color: '#9ca3af', fontSize: '12px' }}>
                      © {new Date().getFullYear()} Banglapremium. All rights reserved.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  );
};