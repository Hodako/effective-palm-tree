import React from 'react';

interface LoginNotificationEmailProps {
  name: string;
  email: string;
  loginTime: string;
}

export const LoginNotificationEmail: React.FC<LoginNotificationEmailProps> = ({ name, email, loginTime }) => {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Login Notification - Banglapremium</title>
      </head>
      <body style={{ margin: '0', padding: '0', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", backgroundColor: '#f4f4f4' }}>
        <table width="100%" cellPadding="0" cellSpacing="0" style={{ backgroundColor: '#f4f4f4', padding: '20px 0' }}>
          <tr>
            <td align="center">
              <table width="600" cellPadding="0" cellSpacing="0" style={{ backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                <tr>
                  <td style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '40px 30px', textAlign: 'center' }}>
                    <img src="https://cdn.banglapremium.shop/logo.svg" alt="Banglapremium Logo" style={{ maxWidth: '150px', marginBottom: '10px' }} />
                    <h1 style={{ margin: '0', color: '#ffffff', fontSize: '32px', fontWeight: '700' }}>Banglapremium</h1>
                    <p style={{ margin: '10px 0 0 0', color: '#e0e7ff', fontSize: '14px' }}>Your Premium Digital Subscription Platform</p>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '40px' }}>
                    <h2 style={{ color: '#1f2937', fontSize: '26px', margin: '0 0 20px 0' }}>Login Notification</h2>
                    <p style={{ color: '#6b7280', fontSize: '16px', lineHeight: '1.6', margin: '0 0 25px 0' }}>
                      Hi {name},
                    </p>
                    <p style={{ color: '#6b7280', fontSize: '16px', lineHeight: '1.6', margin: '0 0 25px 0' }}>
                      We noticed a login to your account ({email}) at {loginTime}.
                    </p>
                    <p style={{ color: '#6b7280', fontSize: '16px', lineHeight: '1.6', margin: '0 0 25px 0' }}>
                      If this was you, no action is needed. If you didn't log in, please secure your account immediately.
                    </p>
                    <div style={{ textAlign: 'center', margin: '30px 0' }}>
                      <a href={`${process.env.AUTH_URL}/account`} style={{ display: 'inline-block', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#ffffff', textDecoration: 'none', padding: '16px 50px', borderRadius: '6px', fontWeight: '600', fontSize: '16px' }}>
                        View Account
                      </a>
                    </div>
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
