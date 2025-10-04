"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Loader2, Save, Palette, Type, Globe, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { toast } from "sonner";

interface SiteSettings {
  // Contact Information
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;

  // Social Media Links
  facebookUrl: string;
  twitterUrl: string;
  instagramUrl: string;
  youtubeUrl: string;

  // About Page
  aboutTitle: string;
  aboutDescription: string;
  aboutContent: string;

  // Theme Settings
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  logoUrl: string;

  // Payment Settings
  bkashNumber: string;
  nagadNumber: string;
}

export default function SiteSettingsPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  const [formData, setFormData] = useState<SiteSettings>({
    contactPhone: "",
    contactEmail: "",
    contactAddress: "",
    facebookUrl: "",
    twitterUrl: "",
    instagramUrl: "",
    youtubeUrl: "",
    aboutTitle: "",
    aboutDescription: "",
    aboutContent: "",
    primaryColor: "#007bff",
    secondaryColor: "#6c757d",
    fontFamily: "Inter, sans-serif",
    logoUrl: "",
    bkashNumber: "",
    nagadNumber: "",
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setIsLoading(true);
    try {
      // Fetch site settings
      const siteSettingsResponse = await fetch('/api/admin/site-settings');
      let siteSettings: any = {};
      if (siteSettingsResponse.ok) {
        siteSettings = await siteSettingsResponse.json();
      }

      // Fetch payment settings
      const paymentSettingsResponse = await fetch('/api/admin/settings');
      let paymentSettings: any = {};
      if (paymentSettingsResponse.ok) {
        const data = await paymentSettingsResponse.json();
        paymentSettings = data.settings || {};
      }

      const combinedSettings = {
        ...siteSettings,
        ...paymentSettings,
      };

      setSettings(combinedSettings);
      setFormData({
        contactPhone: combinedSettings.contactPhone || "",
        contactEmail: combinedSettings.contactEmail || "",
        contactAddress: combinedSettings.contactAddress || "",
        facebookUrl: combinedSettings.facebookUrl || "",
        twitterUrl: combinedSettings.twitterUrl || "",
        instagramUrl: combinedSettings.instagramUrl || "",
        youtubeUrl: combinedSettings.youtubeUrl || "",
        aboutTitle: combinedSettings.aboutTitle || "",
        aboutDescription: combinedSettings.aboutDescription || "",
        aboutContent: combinedSettings.aboutContent || "",
        primaryColor: combinedSettings.primaryColor || "#007bff",
        secondaryColor: combinedSettings.secondaryColor || "#6c757d",
        fontFamily: combinedSettings.fontFamily || "Inter, sans-serif",
        logoUrl: combinedSettings.logoUrl || "",
        bkashNumber: combinedSettings.bkashNumber || "",
        nagadNumber: combinedSettings.nagadNumber || "",
      });
    } catch (error) {
      console.error('Error fetching settings:', error);
      toast.error("Failed to load settings");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      // Save site settings
      const siteSettingsResponse = await fetch('/api/admin/site-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactPhone: formData.contactPhone,
          contactEmail: formData.contactEmail,
          contactAddress: formData.contactAddress,
          facebookUrl: formData.facebookUrl,
          twitterUrl: formData.twitterUrl,
          instagramUrl: formData.instagramUrl,
          youtubeUrl: formData.youtubeUrl,
          aboutTitle: formData.aboutTitle,
          aboutDescription: formData.aboutDescription,
          aboutContent: formData.aboutContent,
          primaryColor: formData.primaryColor,
          secondaryColor: formData.secondaryColor,
          fontFamily: formData.fontFamily,
          logoUrl: formData.logoUrl,
        }),
      });

      // Save payment settings
      const paymentSettingsResponse = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bkashNumber: formData.bkashNumber,
          nagadNumber: formData.nagadNumber,
        }),
      });

      if (siteSettingsResponse.ok && paymentSettingsResponse.ok) {
        toast.success("All settings saved successfully!");
        fetchSettings(); // Refresh the data
      } else {
        const siteError = siteSettingsResponse.ok ? null : await siteSettingsResponse.json();
        const paymentError = paymentSettingsResponse.ok ? null : await paymentSettingsResponse.json();
        toast.error(siteError?.message || paymentError?.message || "Failed to save some settings");
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error("Failed to save settings");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Site Settings</h1>
        <p className="text-muted-foreground mt-2">
          Configure your website settings, contact information, and appearance.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Tabs defaultValue="contact" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="contact">Contact</TabsTrigger>
            <TabsTrigger value="social">Social Media</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="theme">Theme</TabsTrigger>
            <TabsTrigger value="payment">Payment</TabsTrigger>
          </TabsList>

          {/* Contact Information */}
          <TabsContent value="contact">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Phone Number</Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      placeholder="+8801712345678"
                      value={formData.contactPhone}
                      onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Email Address</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="contact@example.com"
                      value={formData.contactEmail}
                      onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactAddress">Address</Label>
                  <Textarea
                    id="contactAddress"
                    placeholder="Your business address"
                    value={formData.contactAddress}
                    onChange={(e) => setFormData({ ...formData, contactAddress: e.target.value })}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Social Media Links */}
          <TabsContent value="social">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Social Media Links
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="facebookUrl" className="flex items-center gap-2">
                      <Facebook className="h-4 w-4" />
                      Facebook URL
                    </Label>
                    <Input
                      id="facebookUrl"
                      type="url"
                      placeholder="https://facebook.com/yourpage"
                      value={formData.facebookUrl}
                      onChange={(e) => setFormData({ ...formData, facebookUrl: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="twitterUrl" className="flex items-center gap-2">
                      <Twitter className="h-4 w-4" />
                      Twitter URL
                    </Label>
                    <Input
                      id="twitterUrl"
                      type="url"
                      placeholder="https://twitter.com/yourhandle"
                      value={formData.twitterUrl}
                      onChange={(e) => setFormData({ ...formData, twitterUrl: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="instagramUrl" className="flex items-center gap-2">
                      <Instagram className="h-4 w-4" />
                      Instagram URL
                    </Label>
                    <Input
                      id="instagramUrl"
                      type="url"
                      placeholder="https://instagram.com/yourhandle"
                      value={formData.instagramUrl}
                      onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="youtubeUrl" className="flex items-center gap-2">
                      <Youtube className="h-4 w-4" />
                      YouTube URL
                    </Label>
                    <Input
                      id="youtubeUrl"
                      type="url"
                      placeholder="https://youtube.com/yourchannel"
                      value={formData.youtubeUrl}
                      onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* About Page */}
          <TabsContent value="about">
            <Card>
              <CardHeader>
                <CardTitle>About Page Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="aboutTitle">Page Title</Label>
                  <Input
                    id="aboutTitle"
                    placeholder="About Us"
                    value={formData.aboutTitle}
                    onChange={(e) => setFormData({ ...formData, aboutTitle: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="aboutDescription">Short Description</Label>
                  <Textarea
                    id="aboutDescription"
                    placeholder="A brief description of your business"
                    value={formData.aboutDescription}
                    onChange={(e) => setFormData({ ...formData, aboutDescription: e.target.value })}
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="aboutContent">Full Content</Label>
                  <Textarea
                    id="aboutContent"
                    placeholder="Detailed about page content"
                    value={formData.aboutContent}
                    onChange={(e) => setFormData({ ...formData, aboutContent: e.target.value })}
                    rows={8}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Theme Settings */}
          <TabsContent value="theme">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Theme Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="primaryColor">Primary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="primaryColor"
                        type="color"
                        value={formData.primaryColor}
                        onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                        className="w-16 h-10 p-1"
                      />
                      <Input
                        type="text"
                        value={formData.primaryColor}
                        onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                        placeholder="#007bff"
                        className="flex-1"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="secondaryColor">Secondary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="secondaryColor"
                        type="color"
                        value={formData.secondaryColor}
                        onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                        className="w-16 h-10 p-1"
                      />
                      <Input
                        type="text"
                        value={formData.secondaryColor}
                        onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                        placeholder="#6c757d"
                        className="flex-1"
                      />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fontFamily" className="flex items-center gap-2">
                      <Type className="h-4 w-4" />
                      Font Family
                    </Label>
                    <Input
                      id="fontFamily"
                      placeholder="Inter, sans-serif"
                      value={formData.fontFamily}
                      onChange={(e) => setFormData({ ...formData, fontFamily: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="logoUrl">Logo URL</Label>
                    <Input
                      id="logoUrl"
                      type="url"
                      placeholder="https://example.com/logo.png"
                      value={formData.logoUrl}
                      onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payment Settings */}
          <TabsContent value="payment">
            <Card>
              <CardHeader>
                <CardTitle>Payment Method Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bkashNumber">bKash Number</Label>
                    <Input
                      id="bkashNumber"
                      type="text"
                      placeholder="01712345678"
                      value={formData.bkashNumber}
                      onChange={(e) => setFormData({ ...formData, bkashNumber: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nagadNumber">Nagad Number</Label>
                    <Input
                      id="nagadNumber"
                      type="text"
                      placeholder="01812345678"
                      value={formData.nagadNumber}
                      onChange={(e) => setFormData({ ...formData, nagadNumber: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end mt-6">
          <Button type="submit" disabled={isSaving} size="lg">
            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Save All Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
