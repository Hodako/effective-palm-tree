import Link from "next/link";
import React from "react";
import Image from "next/image";

interface LogoProps {
  logoImageKey?: string | null;
}

export const Logo = ({ logoImageKey }: LogoProps) => {
  const logoImageUrl = "https://cdn.banglapremium.shop/logo.svg";

  return (
    <Link href="/" className="flex items-center gap-2 text-lg font-bold text-primary hover:opacity-80 transition-opacity">
      <Image
        src={logoImageUrl}
        alt="Bangla Premium Logo"
        width={32}
        height={32}
        className="h-8 w-8 md:h-6 md:w-6"
      />
      <span className="font-headline hidden md:inline">Bangla Premium</span>
    </Link>
  );
};