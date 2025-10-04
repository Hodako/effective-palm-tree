import React from 'react';
import { OrderItem, Product } from '@prisma/client';

interface ProductDeliveryEmailProps {
  item: OrderItem & { product: Product };
  recipientEmail: string;
}

export const ProductDeliveryEmail: React.FC<ProductDeliveryEmailProps> = ({ item, recipientEmail }) => {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Your Digital Product from Banglapremium</title>
      </head>
      <body style={{ margin: '0', padding: '0', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", backgroundColor: '#f4f4f4' }}>
        <table width="100%" cellPadding="0" cellSpacing="0" style={{ backgroundColor: '#f4f4f4', padding: '20px 0' }}>
          <tr>
            <td align="center">
              <table width="600" cellPadding="0" cellSpacing="0" style={{ backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                <tr>
                  <td style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '40px 30px', textAlign: 'center' }}>
                    <h1 style={{ margin: '0', color: '#ffffff', fontSize: '32px', fontWeight: '700' }}>Banglapremium</h1>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '40px' }}>
                    <h2 style={{ color: '#1f2937', fontSize: '26px', margin: '0 0 20px 0' }}>Your Product is Here!</h2>
                    <p style={{ color: '#6b7280', fontSize: '16px', lineHeight: '1.6', margin: '0 0 25px 0' }}>
                      Hello, you have received a digital product: <strong>{item.product.name}</strong>.
                    </p>
                    <div style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', padding: '20px', margin: '25px 0', borderRadius: '4px' }}>
                      <h3 style={{ margin: '0 0 15px 0', color: '#1f2937', fontSize: '18px' }}>Product Information</h3>
                      <p style={{ margin: '0 0 10px 0', color: '#374151' }}><strong>Product:</strong> {item.product.name}</p>
                      <p style={{ margin: '0', color: '#374151' }}><strong>Description:</strong> {item.product.description}</p>
                      {/* In a real app, you would include license keys, download links, etc. here */}
                      <p style={{ marginTop: '20px', color: '#374151', fontStyle: 'italic' }}>
                        Please follow the instructions provided by the service to activate your subscription.
                      </p>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ backgroundColor: '#f9fafb', padding: '30px 40px', textAlign: 'center' }}>
                    <p style={{ margin: '0', color: '#9ca3af', fontSize: '12px' }}>
                      This product was purchased for you via Banglapremium.
                      <br />© {new Date().getFullYear()} Banglapremium. All rights reserved.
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