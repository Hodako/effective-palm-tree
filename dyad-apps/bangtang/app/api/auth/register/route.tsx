import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { sendEmail } from "@/lib/email";
import { WelcomeEmail } from "@/src/components/emails/WelcomeEmail";

const prisma = new PrismaClient();

const registerSchema = z.object({
  name: z.string().min(1, { message: "Full name is required." }),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = registerSchema.parse(body);

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ message: "User with this email already exists." }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "user" as const,
        emailVerified: new Date(), // Set email as verified immediately
      },
    });

    // Send welcome email
    try {
      await sendEmail({
        to: email,
        subject: "Welcome to Banglapremium",
        type: "welcome",
        react: WelcomeEmail({ name }),
      });
    } catch (emailError) {
      console.error("Failed to send welcome email:", emailError);
      // Don't fail registration if email fails
    }

    return NextResponse.json({ message: "User registered successfully. You can now log in." }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Invalid input.", errors: error.errors }, { status: 400 });
    }
    console.error("Registration error:", error);
    return NextResponse.json({ message: "Internal server error." }, { status: 500 });
  }
}
