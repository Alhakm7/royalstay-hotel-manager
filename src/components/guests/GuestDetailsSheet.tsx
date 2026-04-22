import React from 'react';
import { SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Phone, Mail, FileText, CreditCard, Clock, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
interface GuestDetailsSheetProps {
  guest: any;
}
export function GuestDetailsSheet({ guest }: GuestDetailsSheetProps) {
  if (!guest) return null;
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
                {guest.stays} Stays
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
                  <span className="text-sm font-medium">{guest.email || 'j.doe@example.com'}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl">
                  <Phone className="h-4 w-4 text-royal" />
                  <span className="text-sm font-medium">{guest.phone || '+1 234 567 890'}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl">
                  <FileText className="h-4 w-4 text-royal" />
                  <span className="text-sm font-medium">Passport: {guest.passportId || 'A9823421'}</span>
                </div>
              </div>
            </div>
            <div className="p-4 bg-royal rounded-2xl text-white">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium text-white/70">Lifetime Revenue</span>
                <CreditCard className="h-4 w-4 text-white/50" />
              </div>
              <p className="text-2xl font-bold">$12,450.00</p>
            </div>
          </TabsContent>
          <TabsContent value="history" className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="p-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors">
                <div className="flex justify-between mb-2">
                  <span className="font-bold">Room 10{i}</span>
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Completed</Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="h-3 w-3" />
                  <span>April 1{i}, 2024 - April 1{i+2}, 2024</span>
                </div>
              </div>
            ))}
          </TabsContent>
          <TabsContent value="billing" className="space-y-3">
             <div className="flex flex-col gap-2">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                   <div>
                     <p className="text-sm font-bold text-slate-800">INV-2024-00{i}</p>
                     <p className="text-xs text-slate-500">May {i}, 2024</p>
                   </div>
                   <div className="text-right">
                     <p className="text-sm font-bold text-royal">$450.00</p>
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