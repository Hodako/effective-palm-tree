import type { Metadata } from "next";
import { Inter, Poppins, Roboto, Lato } from "next/font/google";
import "./globals.css";
import { Header } from "@/src/components/header";
import { Footer } from "@/src/components/Footer";
import { Providers } from "@/src/components/providers";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700", "800"], variable: "--font-sans-poppins" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans-roboto" });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans-lato" });

const fontMap = {
  inter: { variable: inter.variable, className: inter.className },
  poppins: { variable: poppins.variable, className: poppins.className },
  roboto: { variable: roboto.variable, className: roboto.className },
  lato: { variable: lato.variable, className: lato.className },
};

export const metadata: Metadata = {
  title: "Bangla Premium",
  description: "Your premium digital subscriptions and services.",
};

async function getFontSettings() {
  try {
    const settings = await prisma.siteSetting.findMany({
      where: { key: { in: ['fontFamily', 'headlineFontFamily'] } },
    });
    const font = settings.find(s => s.key === 'fontFamily')?.value || 'inter';
    const headline = settings.find(s => s.key === 'headlineFontFamily')?.value || 'inter';
    return { font, headline };
  } catch (error) {
    console.error("Failed to fetch font settings:", error);
    return { font: 'inter', headline: 'inter' };
  }
}

async function getLogoImageKey() {
  try {
    const logoSetting = await prisma.siteSetting.findUnique({
      where: { key: 'logoImageKey' },
    });
    return logoSetting?.value || null;
  } catch (error) {
    console.error("Failed to fetch logo setting:", error);
    return null;
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { font, headline } = await getFontSettings();
  const logoImageKey = await getLogoImageKey();
  const fontVariable = fontMap[font as keyof typeof fontMap]?.variable || inter.variable;
  const headlineFontVariable = fontMap[headline as keyof typeof fontMap]?.variable || inter.variable;
  const fontClassName = fontMap[font as keyof typeof fontMap]?.className || inter.className;

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans text-foreground antialiased",
          fontClassName
        )}
        style={{
          '--font-sans': `var(${fontVariable})`,
          '--font-headline': `var(${headlineFontVariable})`,
        } as React.CSSProperties}
      >
        <Providers>
          <Header logoImageKey={logoImageKey} />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
