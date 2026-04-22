import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Users, Search, ChevronRight, UserCircle, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetTrigger } from '@/components/ui/sheet';
import { GuestDetailsSheet } from '@/components/guests/GuestDetailsSheet';
import { cn } from '@/lib/utils';
const mockGuests = [
  { id: '1', name: 'Michael Chen', stays: 12, status: 'staying', email: 'm.chen@example.com' },
  { id: '2', name: 'Sarah Wilson', stays: 4, status: 'regular', email: 'sarah.w@example.com' },
  { id: '3', name: 'Emma Thompson', stays: 1, status: 'new', email: 'emma.t@example.com' },
  { id: '4', name: 'David Miller', stays: 25, status: 'regular', email: 'miller.d@example.com' },
];
export function GuestsPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGuest, setSelectedGuest] = useState<any>(null);
  const filteredGuests = mockGuests.filter(g => 
    g.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'staying': return <Badge className="bg-royal text-white rounded-lg">Currently Staying</Badge>;
      case 'regular': return <Badge variant="secondary" className="bg-amber-100 text-amber-700 rounded-lg">Frequent Guest</Badge>;
      default: return <Badge variant="outline" className="rounded-lg">New Guest</Badge>;
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('nav.guests')}</h1>
        <p className="text-muted-foreground">Manage guest profiles and review history.</p>
      </div>
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
        <Input
          placeholder="Search by name, email or passport..."
          className="pl-12 h-14 rounded-2xl bg-white border-none shadow-soft focus-visible:ring-royal/20"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      {filteredGuests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <Sheet>
            {filteredGuests.map((guest) => (
              <SheetTrigger asChild key={guest.id} onClick={() => setSelectedGuest(guest)}>
                <div className="bg-white p-6 rounded-[2rem] shadow-soft border border-transparent hover:border-royal/10 transition-all cursor-pointer group flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-14 w-14 rounded-2xl group-hover:scale-105 transition-transform border-2 border-slate-50 group-hover:border-royal/20">
                      <AvatarFallback className="bg-slate-100 text-slate-500 font-bold group-hover:bg-royal/5 group-hover:text-royal">
                        {guest.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-800">{guest.name}</h3>
                        {guest.stays > 10 && <Star className="h-3 w-3 text-amber-500 fill-amber-500" />}
                      </div>
                      <p className="text-xs text-slate-400">{guest.email}</p>
                      <div className="pt-1">{getStatusBadge(guest.status)}</div>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-royal group-hover:translate-x-1 transition-all" />
                </div>
              </SheetTrigger>
            ))}
            <GuestDetailsSheet guest={selectedGuest} />
          </Sheet>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2rem] shadow-soft border-2 border-dashed border-slate-100">
          <div className="h-20 w-20 rounded-3xl bg-slate-50 flex items-center justify-center mb-6">
            <Users className="h-10 w-10 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-700">No guests found</h3>
          <p className="text-slate-500 mt-2">Try a different name or search term.</p>
        </div>
      )}
    </div>
  );
}