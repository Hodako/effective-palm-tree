"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Mail, Phone, MapPin, Loader2 } from "lucide-react";

interface ContactSettings {
  contactPhone?: string;
  contactEmail?: string;
  contactAddress?: string;
}

export default function ContactUsPage() {
  const [contactSettings, setContactSettings] = useState<ContactSettings>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchContactSettings() {
      try {
        const response = await fetch('/api/site-settings');
        if (response.ok) {
          const settings = await response.json();
          setContactSettings({
            contactPhone: settings.contactPhone,
            contactEmail: settings.contactEmail,
            contactAddress: settings.contactAddress,
          });
        }
      } catch (error) {
        console.error('Failed to fetch contact settings:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchContactSettings();
  }, []);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline md:text-5xl">
          Get in Touch
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          We'd love to hear from you! Whether you have a question about our products, pricing, or anything else, our team is ready to answer all your questions.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="text-center">
          <CardHeader>
            <Mail className="h-10 w-10 mx-auto text-primary" />
          </CardHeader>
          <CardContent>
            <h3 className="text-xl font-semibold">Email Us</h3>
            <p className="text-muted-foreground mt-2">
              Send us an email for any inquiries.
            </p>
            <a
              href={`mailto:${contactSettings.contactEmail || 'support@banglapremium.com'}`}
              className="text-primary font-medium mt-4 block hover:underline"
            >
              {contactSettings.contactEmail || 'support@banglapremium.com'}
            </a>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Phone className="h-10 w-10 mx-auto text-primary" />
          </CardHeader>
          <CardContent>
            <h3 className="text-xl font-semibold">Call Us</h3>
            <p className="text-muted-foreground mt-2">
              Our team is available during business hours.
            </p>
            <a
              href={`tel:${contactSettings.contactPhone || '+8801234567890'}`}
              className="text-primary font-medium mt-4 block hover:underline"
            >
              {contactSettings.contactPhone || '+880 123 456 7890'}
            </a>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <MapPin className="h-10 w-10 mx-auto text-primary" />
          </CardHeader>
          <CardContent>
            <h3 className="text-xl font-semibold">Our Office</h3>
            <p className="text-muted-foreground mt-2">
              {contactSettings.contactAddress ? (
                contactSettings.contactAddress.split('\n').map((line, index) => (
                  <span key={index}>
                    {line}
                    {index < contactSettings.contactAddress!.split('\n').length - 1 && <br />}
                  </span>
                ))
              ) : (
                <>
                  123 Digital Avenue,
                  <br />
                  Dhaka, Bangladesh
                </>
              )}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
