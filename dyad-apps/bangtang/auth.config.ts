import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

export default {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Credentials({
      async authorize(credentials) {
        try {
          const parsedCredentials = z
            .object({ email: z.string().email(), password: z.string().min(6) })
            .safeParse(credentials);

          if (!parsedCredentials.success) {
            // Invalid data format, return null
            return null;
          }

          const { email, password } = parsedCredentials.data;
          const user = await prisma.user.findUnique({ where: { email } });

          // If no user is found or the user has no password (e.g., signed up with Google)
          if (!user || !user.password) {
            return null;
          }

          // Role is now an enum, no conversion needed

          // Verify the password
          const passwordsMatch = await bcrypt.compare(password, user.password);

          if (passwordsMatch) {
            // Passwords match, send login notification email (don't wait for it)
            const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
            fetch(`${baseUrl}/api/send-email`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                to: user.email!,
                subject: "Login Notification - Banglapremium",
                type: 'login-notification',
                data: {
                  name: user.name || 'User',
                  email: user.email!,
                  loginTime: new Date().toLocaleString()
                }
              }),
            }).catch(console.error);

            // Return the user object
            return user;
          }

          // Passwords do not match
          return null;

        } catch (error) {
          // For unexpected errors (e.g., database connection issue), log it and return null
          console.error("Error during authorization:", error);
          return null;
        }
      },
    }),
  ],
} satisfies NextAuthConfig;
