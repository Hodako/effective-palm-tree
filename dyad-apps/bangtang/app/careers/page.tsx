import React from "react";
import { Button } from "@/src/components/ui/button";
import Link from "next/link";

export default function CareersPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline md:text-5xl">
          Join Our Team
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          At Bangla Premium, we're passionate about bringing the best digital services to our customers. We're looking for talented individuals to help us grow.
        </p>
      </div>

      <div className="max-w-3xl mx-auto mt-12 space-y-8">
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-2xl font-bold">Why Work With Us?</h2>
          <p className="mt-4 text-muted-foreground">
            We believe in a collaborative and innovative work environment where every team member's contribution is valued. We offer competitive salaries, flexible work hours, and opportunities for professional growth. Join us and be a part of a dynamic team that's shaping the future of digital e-commerce in the region.
          </p>
        </div>

        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-2xl font-bold">Current Openings</h2>
          <p className="mt-4 text-muted-foreground">
            We are not actively hiring for any specific roles at the moment. However, we are always interested in hearing from talented individuals. If you believe you have what it takes to make a difference at Bangla Premium, please feel free to send your resume and a cover letter to our HR department.
          </p>
          <Button asChild className="mt-6">
            <Link href="mailto:careers@banglapremium.com">
              Email Your Resume
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}