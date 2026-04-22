import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Calendar, Search, MapPin, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { BookingWizard } from '@/components/booking/BookingWizard';
import { Badge } from '@/components/ui/badge';
import { getStatusColor, BookingStatus } from '@/lib/booking-utils';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
const mockBookings = [
  { id: '1', guest: 'John Doe', room: '101', checkIn: '2024-05-20', checkOut: '2024-05-24', status: 'confirmed' as BookingStatus },
  { id: '2', guest: 'Jane Smith', room: '204', checkIn: '2024-05-18', checkOut: '2024-05-22', status: 'checked-in' as BookingStatus },
  { id: '3', guest: 'Alice Johnson', room: '103', checkIn: '2024-05-25', checkOut: '2024-05-28', status: 'pending' as BookingStatus },
];
export function BookingsPage() {
  const { t } = useTranslation();
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const handleBookingComplete = (data: any) => {
    console.log('Booking complete:', data);
    setIsWizardOpen(false);
    toast.success('Reservation successfully created!');
  };
  const filteredBookings = mockBookings.filter(b => 
    b.guest.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.room.includes(searchQuery)
  );
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">{t('nav.bookings')}</h1>
          <p className="text-muted-foreground">Manage reservations and guest stays.</p>
        </div>
        <Dialog open={isWizardOpen} onOpenChange={setIsWizardOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-2xl h-12 px-6 bg-royal hover:bg-royal-hover shadow-glow transition-all active:scale-95">
              <Plus className="h-5 w-5 mr-2" />
              New Booking
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[550px] rounded-3xl p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-royal">Booking Wizard</DialogTitle>
            </DialogHeader>
            <BookingWizard onComplete={handleBookingComplete} onCancel={() => setIsWizardOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
        <Input
          placeholder="Search by guest name or room number..."
          className="pl-12 h-14 rounded-2xl bg-white border-none shadow-soft focus-visible:ring-royal/20"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      {filteredBookings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBookings.map((booking) => (
            <div key={booking.id} className="bg-white p-6 rounded-[2rem] shadow-soft border border-transparent hover:border-royal/10 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="h-12 w-12 rounded-2xl bg-royal/5 flex items-center justify-center text-royal">
                  <Calendar className="h-6 w-6" />
                </div>
                <Badge variant="outline" className={cn("rounded-lg px-3 py-1 font-bold border capitalize", getStatusColor(booking.status))}>
                  {booking.status}
                </Badge>
              </div>
              <div className="space-y-1 mb-6">
                <h3 className="text-xl font-bold text-slate-800">{booking.guest}</h3>
                <div className="flex items-center text-slate-500 text-sm gap-2">
                  <MapPin className="h-3 w-3" />
                  Room {booking.room}
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div className="text-center">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Check In</p>
                  <p className="text-sm font-bold text-slate-700">{booking.checkIn}</p>
                </div>
                <div className="w-8 h-px bg-slate-200" />
                <div className="text-center">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Check Out</p>
                  <p className="text-sm font-bold text-slate-700">{booking.checkOut}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2rem] shadow-soft border-2 border-dashed border-slate-100">
          <div className="h-20 w-20 rounded-3xl bg-slate-50 flex items-center justify-center mb-6">
            <Calendar className="h-10 w-10 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-700">No bookings found</h3>
          <p className="text-slate-500 mt-2">Try adjusting your search or create a new reservation.</p>
        </div>
      )}
    </div>
  );
}