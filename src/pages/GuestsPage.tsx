import React from 'react';
import { useTranslation } from 'react-i18next';
import { Users, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
export function GuestsPage() {
  const { t } = useTranslation();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('nav.guests')}</h1>
        <p className="text-muted-foreground">Directory of guest profiles and stay history.</p>
      </div>
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
        <Input 
          placeholder="Search guests by name or passport..." 
          className="pl-12 h-14 rounded-2xl bg-white border-none shadow-soft focus-visible:ring-royal/20"
        />
      </div>
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2rem] shadow-soft border-2 border-dashed border-slate-100">
        <div className="h-20 w-20 rounded-3xl bg-slate-50 flex items-center justify-center mb-6">
          <Users className="h-10 w-10 text-slate-300" />
        </div>
        <h3 className="text-xl font-bold text-slate-700">Guest list is empty</h3>
        <p className="text-slate-500 mt-2">New guests will appear here as they are booked into the system.</p>
      </div>
    </div>
  );
}