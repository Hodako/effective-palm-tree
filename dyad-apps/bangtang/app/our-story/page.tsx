import React from "react";
import Image from "next/image";
import { getR2PublicUrl } from "@/src/lib/r2";

export default function OurStoryPage() {
  // Using a placeholder image key. You can change this later.
  const storyImageUrl = getR2PublicUrl("streaming-category.jpg");

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline text-center md:text-5xl">
          Our Story
        </h1>
        <p className="mt-4 text-lg text-center text-muted-foreground">
          From a simple idea to a leading digital marketplace.
        </p>

        <div className="relative w-full h-64 md:h-80 mt-8 rounded-lg overflow-hidden shadow-lg">
          <Image
            src={storyImageUrl}
            alt="Our team working"
            fill
            className="object-cover"
          />
        </div>

        <div className="prose prose-lg dark:prose-invert mt-8 mx-auto space-y-6">
          <h2 className="text-2xl font-bold">The Beginning</h2>
          <p>
            Bangla Premium was born from a simple observation: accessing digital subscriptions and services in our region was often complicated and inconvenient. We envisioned a single, trusted platform where users could easily find, purchase, and manage all their favorite digital products, from streaming and gaming to productivity tools.
          </p>

          <h2 className="text-2xl font-bold">Our Mission</h2>
          <p>
            Our mission is to simplify the digital lifestyle. We are committed to providing a seamless, secure, and user-friendly experience. We work directly with service providers to ensure authentic, reliable products at competitive prices. We believe that everyone should have easy access to the tools and entertainment that shape our modern world.
          </p>

          <h2 className="text-2xl font-bold">Looking Ahead</h2>
          <p>
            Today, we are proud to serve thousands of customers, but our journey is far from over. We are constantly expanding our catalog, improving our platform, and listening to our community to better serve your needs. Thank you for being a part of our story.
          </p>
        </div>
      </div>
    </div>
  );
}