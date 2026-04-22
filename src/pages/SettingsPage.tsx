import React from 'react';
import { useTranslation } from 'react-i18next';
import { Settings, Globe, Bell, Shield, Palette, Building } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LanguageToggle } from '@/components/LanguageToggle';
export function SettingsPage() {
  const { t } = useTranslation();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12 space-y-8 animate-fade-in">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Settings</h1>
        <p className="text-muted-foreground">Manage your hotel's global configuration and personal preferences.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-6 md:col-span-2">
          <Card className="border-none shadow-soft rounded-[2rem] p-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Building className="h-5 w-5 text-royal" />
                Hotel Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Hotel Name</Label>
                  <Input defaultValue="RoyalStay Luxury Plaza" className="rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <Label>Contact Email</Label>
                  <Input defaultValue="ops@royalstay.com" className="rounded-xl h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <Input defaultValue="123 Ocean Drive, Luxury District, FL" className="rounded-xl h-12" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-soft rounded-[2rem] p-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Palette className="h-5 w-5 text-royal" />
                Interface
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div className="space-y-0.5">
                  <Label className="text-base font-bold">Display Language</Label>
                  <p className="text-xs text-muted-foreground">Choose your preferred dashboard language.</p>
                </div>
                <LanguageToggle />
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div className="space-y-0.5">
                  <Label className="text-base font-bold">Theme Mode</Label>
                  <p className="text-xs text-muted-foreground">Toggle between light and dark visual styles.</p>
                </div>
                <ThemeToggle className="relative top-0 right-0" />
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card className="border-none shadow-soft rounded-[2rem] p-6 bg-slate-900 text-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-royal flex items-center justify-center">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-lg">System Security</h3>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Last backup: 2 hours ago.
              Cloud synchronization is active and healthy.
            </p>
            <Button variant="secondary" className="w-full rounded-xl bg-white/10 hover:bg-white/20 border-none text-white h-12 font-bold">
              Backup Now
            </Button>
          </Card>
          <Card className="border-none shadow-soft rounded-[2rem] p-6 bg-white">
            <div className="flex items-center gap-3 mb-4">
               <Bell className="h-5 w-5 text-amber-500" />
               <h3 className="font-bold text-slate-800">Notifications</h3>
            </div>
            <p className="text-xs text-slate-500 mb-6">Configure how you receive operational alerts and task updates.</p>
            <Button variant="outline" className="w-full rounded-xl h-11 text-xs font-bold uppercase tracking-wider">Configure Alerts</Button>
          </Card>
        </div>
      </div>
      <div className="flex justify-end pt-4">
        <Button className="rounded-2xl h-14 px-10 bg-royal shadow-glow text-lg font-bold">Save All Changes</Button>
      </div>
    </div>
  );
}