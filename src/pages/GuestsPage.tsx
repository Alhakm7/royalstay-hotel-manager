import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'convex/react';
import { api } from '@convex/_generated/api';
import { Users, Search, ChevronRight, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetTrigger } from '@/components/ui/sheet';
import { GuestDetailsSheet } from '@/components/guests/GuestDetailsSheet';
import { Skeleton } from '@/components/ui/skeleton';
export function GuestsPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGuestId, setSelectedGuestId] = useState<any>(null);
  const guests = useQuery(api.guests.list, { search: searchQuery });
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12 space-y-8 animate-fade-in">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('nav.guests')}</h1>
        <p className="text-muted-foreground">Manage guest profiles and review loyalty history.</p>
      </div>
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
        <Input
          placeholder="Search by name or email..."
          className="pl-12 h-14 rounded-2xl bg-white border-none shadow-soft"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      {!guests ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-24 rounded-3xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Sheet>
            {guests.map((guest) => (
              <SheetTrigger asChild key={guest._id} onClick={() => setSelectedGuestId(guest._id)}>
                <div className="bg-white p-6 rounded-[2rem] shadow-soft border border-transparent hover:border-royal/10 transition-all cursor-pointer group flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-14 w-14 rounded-2xl group-hover:scale-105 border-2 border-slate-50">
                      <AvatarFallback className="bg-slate-100 text-slate-500 font-bold">
                        {guest.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-800">{guest.name}</h3>
                        {guest.loyaltyPoints > 100 && <Star className="h-3 w-3 text-amber-500 fill-amber-500" />}
                      </div>
                      <p className="text-xs text-slate-400">{guest.email}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-royal group-hover:translate-x-1" />
                </div>
              </SheetTrigger>
            ))}
            <GuestDetailsSheet guestId={selectedGuestId} />
          </Sheet>
        </div>
      )}
    </div>
  );
}