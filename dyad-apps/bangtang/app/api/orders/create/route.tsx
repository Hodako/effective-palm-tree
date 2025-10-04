import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { z } from 'zod';
import { sendEmail } from '@/lib/email';
import { OrderConfirmationEmail } from '@/src/components/emails/OrderConfirmationEmail';

const orderItemSchema = z.object({
  id: z.string(),
  quantity: z.number().min(1),
  price: z.number(),
  recipientEmail: z.string().email("Invalid email address."),
});

const createOrderSchema = z.object({
  cartItems: z.array(orderItemSchema).min(1, { message: "Your cart cannot be empty." }),
  paymentMethod: z.enum(["BKASH", "NAGAD"]),
  paymentNumber: z.string(),
  transactionNumber: z.string().min(1, "Transaction Number is required."),
  total: z.number(),
});

export async function POST(req: Request) {
  const session = await auth();

  if (!session?.user?.id || !session.user.email) {
    return NextResponse.json({ message: 'Not authenticated or user email is missing' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const validation = createOrderSchema.safeParse(body);

    if (!validation.success) {
      const errors = validation.error.flatten();
      const errorMessages = Object.entries(errors.fieldErrors)
        .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
        .join('; ');
      
      const finalMessage = errorMessages || "Invalid input. Please check your details.";

      return NextResponse.json({ message: finalMessage, errors: errors }, { status: 400 });
    }

    const { cartItems, paymentMethod, paymentNumber, transactionNumber, total } = validation.data;

    const existingOrder = await prisma.order.findUnique({
      where: { transactionNumber },
    });

    if (existingOrder) {
      return NextResponse.json({ message: 'This transaction number has already been used.' }, { status: 409 });
    }

    const productIds = [...new Set(cartItems.map(item => item.id))];
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    if (products.length !== productIds.length) {
      return NextResponse.json({ message: 'One or more products in the order do not exist.' }, { status: 400 });
    }

    const newOrder = await prisma.order.create({
      data: {
        userId: session.user.id,
        total,
        paymentMethod,
        paymentNumber,
        transactionNumber,
        status: 'PROCESSING',
        items: {
          create: cartItems.map(item => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
            recipientEmail: item.recipientEmail,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    // Send order confirmation email without waiting for it to complete
    sendEmail({
      to: session.user.email,
      subject: `Your Banglapremium Order #${newOrder.id.slice(-8)} is Processing`,
      type: "order-confirmation",
      react: <OrderConfirmationEmail order={newOrder} userName={session.user.name || 'Customer'} />,
    });

    return NextResponse.json({ message: 'Order created successfully', order: newOrder }, { status: 201 });

  } catch (error) {
    console.error('Failed to create order:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}