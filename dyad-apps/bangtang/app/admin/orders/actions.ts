"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";

const getStatusMessage = (status: string) => {
  switch (status) {
    case "PAYMENT_VERIFIED":
      return "We have successfully verified your payment. Your order will be completed shortly.";
    case "COMPLETED":
      return "Your order has been completed! Your product details have been sent to the recipient emails provided.";
    case "CANCELLED":
      return "Your order has been cancelled. If you have already paid, please contact support for a refund.";
    default:
      return "Your order is currently being processed.";
  }
};

export async function updateOrderStatus(orderId: string, status: string) {
  try {
    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: { status: status as any },
      include: {
        user: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    }) as any;

    if (updatedOrder && updatedOrder.user.email) {
      const message = getStatusMessage(status);
      // Send email without waiting for it to complete
      await sendEmail({
        to: updatedOrder.user.email,
        subject: `Update on your Banglapremium Order #${orderId.slice(-8)}`,
        type: 'order-status-update',
        data: {
          order: updatedOrder,
          userName: updatedOrder.user.name || 'Customer',
          status,
          message,
        },
      });

      // If order is completed, send product details to recipients
      if (status === "COMPLETED") {
        for (const item of updatedOrder.items) {
          // Send emails without waiting for them to complete
          await sendEmail({
            to: item.recipientEmail,
            subject: `Your digital product: ${item.product.name}`,
            type: 'product-delivery',
            data: {
              item,
              recipientEmail: item.recipientEmail,
            },
          });
        }
      }
    }

    revalidatePath(`/admin/orders`);
    revalidatePath(`/admin/orders/${orderId}`);
    revalidatePath(`/account/orders`);
    return { success: true, message: "Order status updated successfully." };
  } catch (error) {
    console.error("Failed to update order status:", error);
    return { success: false, message: "Failed to update order status." };
  }
}

export async function deleteOrder(orderId: string) {
  try {
    await prisma.order.delete({
      where: { id: orderId },
    });
    revalidatePath(`/admin/orders`);
    return { success: true, message: "Order deleted successfully." };
  } catch (error) {
    console.error("Failed to delete order:", error);
    return { success: false, message: "Failed to delete order." };
  }
}
