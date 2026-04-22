import React from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function BookingsPage() {
  const { t } = useTranslation();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">{t('nav.bookings')}</h1>
          <p className="text-muted-foreground">Manage reservations and initiate the booking wizard.</p>
        </div>
        <Button className="rounded-2xl h-12 px-6 bg-royal hover:bg-royal-hover shadow-glow transition-all active:scale-95">
          <Plus className="h-5 w-5 mr-2" />
          New Booking
        </Button>
      </div>
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2rem] shadow-soft border-2 border-dashed border-slate-100">
        <div className="h-20 w-20 rounded-3xl bg-slate-50 flex items-center justify-center mb-6">
          <Calendar className="h-10 w-10 text-slate-300" />
        </div>
        <h3 className="text-xl font-bold text-slate-700">No active bookings found</h3>
        <p className="text-slate-500 mt-2 max-w-xs text-center">Start by creating a new reservation or searching for existing guest records.</p>
        <Button variant="outline" className="mt-8 rounded-xl px-8 border-slate-200 text-slate-600">
          Sync Reservations
        </Button>
      </div>
    </div>
  );
}