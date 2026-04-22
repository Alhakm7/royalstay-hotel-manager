import React from 'react';
import { useQuery } from 'convex/react';
import { api } from '@convex/_generated/api';
import { SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Phone, Mail, FileText, CreditCard, Clock, Star } from 'lucide-react';
import { format } from 'date-fns';
import { Id } from '@convex/_generated/dataModel';
interface GuestDetailsSheetProps {
  guestId: Id<"guests"> | null;
}
export function GuestDetailsSheet({ guestId }: GuestDetailsSheetProps) {
  const guest = useQuery(api.guests.get, guestId ? { guestId } : "skip");
  const history = useQuery(api.guests.getHistory, guestId ? { guestId } : "skip") ?? [];
  if (!guestId || !guest) return null;
  const lifetimeRevenue = history.reduce((sum, b) => sum + b.totalPrice, 0);
  return (
    <SheetContent className="sm:max-w-md border-l-0 shadow-deep rounded-l-[3rem]">
      <SheetHeader className="pb-6 border-b">
        <div className="flex items-center gap-4 mt-4">
          <Avatar className="h-16 w-16 rounded-2xl shadow-glow border-2 border-royal/20">
            <AvatarFallback className="bg-royal text-white font-bold text-xl">
              {guest.name.split(' ').map((n: string) => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <SheetTitle className="text-2xl font-bold">{guest.name}</SheetTitle>
            <div className="flex gap-2">
              <Badge variant="secondary" className="rounded-lg bg-royal/10 text-royal border-none">
                <Star className="h-3 w-3 mr-1 fill-royal" />
                Loyalty Member
              </Badge>
              <Badge variant="outline" className="rounded-lg">
                {history.length} Stays
              </Badge>
            </div>
          </div>
        </div>
      </SheetHeader>
      <div className="py-6 overflow-y-auto h-[calc(100vh-180px)] scrollbar-none">
        <Tabs defaultValue="info" className="w-full">
          <TabsList className="w-full bg-slate-100 rounded-xl p-1 mb-6">
            <TabsTrigger value="info" className="flex-1 rounded-lg">Profile</TabsTrigger>
            <TabsTrigger value="history" className="flex-1 rounded-lg">History</TabsTrigger>
            <TabsTrigger value="billing" className="flex-1 rounded-lg">Billing</TabsTrigger>
          </TabsList>
          <TabsContent value="info" className="space-y-6">
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Contact Information</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl">
                  <Mail className="h-4 w-4 text-royal" />
                  <span className="text-sm font-medium">{guest.email}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl">
                  <Phone className="h-4 w-4 text-royal" />
                  <span className="text-sm font-medium">{guest.phone}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl">
                  <FileText className="h-4 w-4 text-royal" />
                  <span className="text-sm font-medium">Passport: {guest.passportId}</span>
                </div>
              </div>
            </div>
            <div className="p-4 bg-royal rounded-2xl text-white shadow-glow">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium text-white/70">Lifetime Revenue</span>
                <CreditCard className="h-4 w-4 text-white/50" />
              </div>
              <p className="text-2xl font-bold">${lifetimeRevenue.toLocaleString()}</p>
            </div>
          </TabsContent>
          <TabsContent value="history" className="space-y-4">
            {history.length > 0 ? history.map((stay) => (
              <div key={stay._id} className="p-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-slate-800">Room {stay.roomNumber}</span>
                  <Badge variant="outline" className="capitalize text-[10px]">{stay.status}</Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="h-3 w-3" />
                  <span>{format(stay.checkIn, 'MMM d, yyyy')} - {format(stay.checkOut, 'MMM d, yyyy')}</span>
                </div>
              </div>
            )) : (
              <div className="text-center py-10 text-muted-foreground text-sm">No stay history found.</div>
            )}
          </TabsContent>
          <TabsContent value="billing" className="space-y-3">
             <div className="flex flex-col gap-2">
               {history.map((stay) => (
                 <div key={stay._id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                   <div>
                     <p className="text-sm font-bold text-slate-800">Reservation #{stay._id.slice(-6).toUpperCase()}</p>
                     <p className="text-xs text-slate-500">{format(stay.checkIn, 'MMM d, yyyy')}</p>
                   </div>
                   <div className="text-right">
                     <p className="text-sm font-bold text-royal">${stay.totalPrice.toLocaleString()}</p>
                     <p className="text-[10px] text-green-600 font-bold uppercase tracking-wider">Paid</p>
                   </div>
                 </div>
               ))}
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </SheetContent>
  );
}