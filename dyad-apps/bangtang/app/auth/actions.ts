"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";

import crypto from "crypto";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

const emailSchema = z.string().email({ message: "Please enter a valid email address." });
const passwordSchema = z.string().min(6, { message: "Password must be at least 6 characters." });

export async function requestPasswordReset(prevState: any, formData: FormData) {
  const email = formData.get("email");
  const validation = emailSchema.safeParse(email);

  if (!validation.success) {
    return { success: false, message: validation.error.errors[0].message };
  }

  const user = await prisma.user.findUnique({ where: { email: validation.data } });

  // Don't reveal if user exists or not for security
  if (user) {
    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(new Date().getTime() + 3600 * 1000); // 1 hour

    await prisma.passwordResetToken.create({
      data: {
        identifier: user.email!,
        token,
        expires,
      },
    });

    // Prioritize localhost for development
    let baseUrl = process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : (process.env.DOMAIN || process.env.NEXTAUTH_URL || 'http://localhost:3000');

    // Ensure the URL has a protocol
    if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
      baseUrl = `https://${baseUrl}`;
    }

    const resetLink = `${baseUrl}/reset-password/${token}`;

    // Send email without waiting for it to complete
    sendEmail({
      to: user.email!,
      subject: "Reset Your Banglapremium Password",
      type: "password-reset",
      data: {
        resetLink,
        expires: expires.toLocaleString(),
      },
    });
  }

  return {
    success: true,
    message: "If an account with that email exists, you will receive a password reset link shortly.",
  };
}

export async function resetPassword(prevState: any, formData: FormData) {
  const password = formData.get("password");
  const token = formData.get("token");

  if (!token || typeof token !== "string") {
    return { success: false, message: "Invalid or missing token." };
  }

  const validation = passwordSchema.safeParse(password);
  if (!validation.success) {
    return { success: false, message: validation.error.errors[0].message };
  }

  const resetToken = await prisma.passwordResetToken.findUnique({ where: { token } });

  if (!resetToken || resetToken.expires < new Date()) {
    return { success: false, message: "Invalid or expired password reset token." };
  }

  const hashedPassword = await bcrypt.hash(validation.data, 10);

  await prisma.user.update({
    where: { email: resetToken.identifier },
    data: { password: hashedPassword },
  });

  await prisma.passwordResetToken.delete({ where: { token } });

  revalidatePath("/login");
  return { success: true, message: "Your password has been reset successfully. You can now log in." };
}
