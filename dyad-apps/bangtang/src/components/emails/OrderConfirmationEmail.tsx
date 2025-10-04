import React from 'react';
import { Order, OrderItem, Product } from '@prisma/client';

interface OrderConfirmationEmailProps {
  order: Order & { items: (OrderItem & { product: Product })[] };
  userName: string;
}

export const OrderConfirmationEmail: React.FC<OrderConfirmationEmailProps> = ({ order, userName }) => {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Order Confirmation - Banglapremium</title>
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
                  <td align="center" style={{ padding: '40px 30px 20px 30px' }}>
                    <div style={{ width: '80px', height: '80px', backgroundColor: '#10b981', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '0 40px 30px 40px' }}>
                    <h2 style={{ color: '#1f2937', fontSize: '26px', margin: '0 0 15px 0', textAlign: 'center' }}>Your Order is Processing!</h2>
                    <p style={{ color: '#6b7280', fontSize: '16px', lineHeight: '1.6', margin: '0 0 20px 0', textAlign: 'center' }}>
                      Hi {userName}, thank you for your order. We're getting it ready for you.
                    </p>
                    <div style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', padding: '20px', margin: '25px 0', borderRadius: '4px' }}>
                      <h3 style={{ margin: '0 0 15px 0', color: '#1f2937', fontSize: '18px', borderBottom: '1px solid #e5e7eb', paddingBottom: '10px' }}>Order Summary</h3>
                      {order.items.map(item => (
                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f3f4f6' }}>
                          <span style={{ color: '#374151' }}>{item.product.name} (x{item.quantity})</span>
                          <span style={{ color: '#1f2937', fontWeight: '600' }}>৳{item.price.toFixed(2)}</span>
                        </div>
                      ))}
                      <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '15px', marginTop: '10px' }}>
                        <span style={{ color: '#1f2937', fontWeight: 'bold', fontSize: '18px' }}>Total</span>
                        <span style={{ color: '#1f2937', fontWeight: 'bold', fontSize: '18px' }}>৳{order.total.toFixed(2)}</span>
                      </div>
                    </div>
                    <div style={{ backgroundColor: '#eff6ff', padding: '20px', borderRadius: '6px', margin: '25px 0' }}>
                      <h3 style={{ margin: '0 0 15px 0', color: '#1e40af', fontSize: '16px' }}>What's Next?</h3>
                      <p style={{ margin: '0', color: '#1e3a8a', fontSize: '14px', lineHeight: '1.6' }}>
                        Our team is verifying your payment. You'll receive another email once your order is completed and your products are delivered. This usually takes a few hours.
                      </p>
                    </div>
                    <div style={{ textAlign: 'center', margin: '30px 0 20px 0' }}>
                      <a href={`${process.env.AUTH_URL}/account/orders`} style={{ display: 'inline-block', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#ffffff', textDecoration: 'none', padding: '14px 40px', borderRadius: '6px', fontWeight: '600', fontSize: '15px' }}>View Your Orders</a>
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