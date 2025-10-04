import React from "react";
import { MadeWithDyad } from "@/components/made-with-dyad";

export const HomePageContent = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground">
      <div className="text-center p-4">
        <h1 className="text-4xl font-bold mb-4">Welcome to Bangla Premium!</h1>
        <p className="text-xl text-muted-foreground">
          Your Next.js e-commerce platform is ready.
        </p>
        <p className="text-lg text-muted-foreground mt-2">
          Start building your amazing project here!
        </p>
      </div>
      <MadeWithDyad />
    </div>
  );
};