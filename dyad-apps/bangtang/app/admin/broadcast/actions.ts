"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import { auth } from "@/auth";

const broadcastSchema = z.object({
  subject: z.string().min(1, "Subject is required."),
  message: z.string().min(1, "Message is required."),
});

export async function sendBroadcast(prevState: any, formData: FormData) {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    return { success: false, message: "Unauthorized." };
  }

  const validation = broadcastSchema.safeParse({
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!validation.success) {
    return { success: false, message: validation.error.errors[0].message };
  }

  const { subject, message } = validation.data;

  try {
    const users = await prisma.user.findMany({
      where: { email: { not: null } },
    });

    // In a real large-scale app, this should be a background job.
    // For now, we send them sequentially but without awaiting.
    for (const user of users) {
      await sendEmail({
        to: user.email!,
        subject,
        type: 'broadcast',
        data: {
          subject,
          message,
        },
      });
    }

    return { success: true, message: `Broadcast sent to ${users.length} users.` };
  } catch (error) {
    console.error("Broadcast failed:", error);
    return { success: false, message: "An unexpected error occurred while sending the broadcast." };
  }
}
