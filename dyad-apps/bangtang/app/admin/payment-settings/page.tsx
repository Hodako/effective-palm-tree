'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Loader2, Plus, Trash2, CreditCard, Settings } from 'lucide-react';
import { toast } from 'sonner';

interface PaymentSetting {
  key: string;
  value: string;
}

const BKASH_LOGO_URL = "/images/bkash-logo.png"; // Adjust path as needed
const NAGAD_LOGO_URL = "/images/nagad-logo.png"; // Adjust path as needed

export default function PaymentSettingsPage() {
  const [settings, setSettings] = useState<PaymentSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/admin/payment-settings');
      if (response.ok) {
        const data = await response.json();
        setSettings(data);
      } else {
        toast.error('Failed to fetch payment settings');
      }
    } catch (error) {
      console.error('Error fetching payment settings:', error);
      toast.error('Error fetching payment settings');
    } finally {
      setLoading(false);
    }
  };

  const addSetting = async () => {
    if (!newKey.trim() || !newValue.trim()) {
      toast.error('Both key and value are required');
      return;
    }

    setSaving(true);
    try {
      const response = await fetch('/api/admin/payment-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: newKey.trim(), value: newValue.trim() })
      });

      if (response.ok) {
        toast.success('Payment setting added successfully');
        setNewKey('');
        setNewValue('');
        fetchSettings();
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to add payment setting');
      }
    } catch (error) {
      console.error('Error adding payment setting:', error);
      toast.error('Error adding payment setting');
    } finally {
      setSaving(false);
    }
  };

  const updateSetting = async (key: string, value: string) => {
    setSaving(true);
    try {
      const response = await fetch('/api/admin/payment-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value })
      });

      if (response.ok) {
        toast.success('Payment setting updated successfully');
        fetchSettings();
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to update payment setting');
      }
    } catch (error) {
      console.error('Error updating payment setting:', error);
      toast.error('Error updating payment setting');
    } finally {
      setSaving(false);
    }
  };

  const deleteSetting = async (key: string) => {
    if (!confirm('Are you sure you want to delete this payment setting?')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/payment-settings?key=${encodeURIComponent(key)}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        toast.success('Payment setting deleted successfully');
        fetchSettings();
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to delete payment setting');
      }
    } catch (error) {
      console.error('Error deleting payment setting:', error);
      toast.error('Error deleting payment setting');
    }
  };

  const handleLogoClick = (key: string) => {
    const existingValue = settings.find(s => s.key === key)?.value || '';
    setNewKey(key);
    setNewValue(existingValue);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <CreditCard className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Payment Settings</h1>
          <p className="text-muted-foreground">
            Configure payment methods, numbers, and related settings
          </p>
        </div>
      </div>

      {/* Add New Setting */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add New Payment Setting
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <Label htmlFor="newKey">Setting Key</Label>
              <Input
                id="newKey"
                placeholder="e.g., BKASH_NUMBER"
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="newValue">Setting Value</Label>
              <Input
                id="newValue"
                placeholder="e.g., 01712345678"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={addSetting}
                disabled={saving}
                className="w-full"
              >
                {saving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Setting
                  </>
                )}
              </Button>
              {/* bKash and Nagad logos for quick add */}
              <img
                src={BKASH_LOGO_URL}
                alt="bKash"
                className="h-10 cursor-pointer"
                onClick={() => handleLogoClick('BKASH_NUMBER')}
                title="Add/Edit bKash Number"
              />
              <img
                src={NAGAD_LOGO_URL}
                alt="Nagad"
                className="h-10 cursor-pointer"
                onClick={() => handleLogoClick('NAGAD_NUMBER')}
                title="Add/Edit Nagad Number"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Existing Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Current Payment Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          {settings.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No payment settings configured yet. Add your first setting above.
            </div>
          ) : (
            <div className="space-y-4">
              {settings.map((setting) => (
                <div key={setting.key} className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">{setting.key}</Badge>
                    </div>
                    <Input
                      value={setting.value}
                      onChange={(e) => {
                        const updatedSettings = settings.map(s =>
                          s.key === setting.key ? { ...s, value: e.target.value } : s
                        );
                        setSettings(updatedSettings);
                      }}
                      onBlur={(e) => {
                        if (e.target.value !== setting.value) {
                          updateSetting(setting.key, e.target.value);
                        }
                      }}
                      className="font-mono"
                    />
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteSetting(setting.key)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Common Payment Settings Suggestions */}
      <Card>
        <CardHeader>
          <CardTitle>Suggested Payment Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <h4 className="font-semibold">bKash Settings</h4>
              <div className="space-y-1 text-muted-foreground">
                <div><code>BKASH_NUMBER</code> - Your bKash merchant number</div>
                <div><code>BKASH_PERSONAL</code> - Your personal bKash number</div>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Nagad Settings</h4>
              <div className="space-y-1 text-muted-foreground">
                <div><code>NAGAD_NUMBER</code> - Your Nagad merchant number</div>
                <div><code>NAGAD_PERSONAL</code> - Your personal Nagad number</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
