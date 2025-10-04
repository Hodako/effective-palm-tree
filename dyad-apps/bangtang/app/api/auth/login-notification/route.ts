import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { email, name: providedName } = await req.json();

    // Fetch user name if not provided
    let name = providedName;
    if (!name) {
      const user = await prisma.user.findUnique({
        where: { email },
        select: { name: true }
      });
      name = user?.name || 'User';
    }

    const loginTime = new Date().toLocaleString();

    // Send login notification email via email handler service (don't wait)
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    fetch(`${baseUrl}/api/send-email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: email,
        subject: "Login Notification - Banglapremium",
        type: 'login-notification',
        data: { name, email, loginTime }
      }),
    }).catch(console.error);

    return NextResponse.json({ message: "Login notification sent." });
  } catch (error) {
    console.error("Failed to send login notification:", error);
    return NextResponse.json({ message: "Failed to send notification." }, { status: 500 });
  }
}
