import React from 'react';

interface Product {
  name: string;
  quantity: number;
  price: number;
}

interface OrderDeliveryEmailProps {
  orderId: string;
  products: Product[];
}

export const OrderDeliveryEmail: React.FC<OrderDeliveryEmailProps> = ({ orderId, products }) => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ color: '#333', textAlign: 'center' }}>Your Banglapremium Purchase</h1>
      <p style={{ fontSize: '16px', lineHeight: '1.5' }}>
        Order #{orderId}
      </p>
      <p style={{ fontSize: '16px', lineHeight: '1.5' }}>
        Your products will be delivered soon!
      </p>
      <h2 style={{ color: '#333', marginTop: '20px' }}>Products:</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {products.map((product, index) => (
          <li key={index} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
            <strong>{product.name}</strong> - Quantity: {product.quantity} - Price: ${product.price}
          </li>
        ))}
      </ul>
      <p style={{ fontSize: '16px', lineHeight: '1.5', marginTop: '20px' }}>
        Thank you for shopping with us!
      </p>
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <a
          href="https://banglapremium.shop"
          style={{
            backgroundColor: '#007bff',
            color: '#fff',
            padding: '10px 20px',
            textDecoration: 'none',
            borderRadius: '5px',
            display: 'inline-block'
          }}
        >
          Visit Banglapremium
        </a>
      </div>
    </div>
  );
};
