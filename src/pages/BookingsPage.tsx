import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@convex/_generated/api';
import { Plus, Calendar, Search, MapPin, MoreHorizontal, User, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { BookingWizard } from '@/components/booking/BookingWizard';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sheet, SheetTrigger } from '@/components/ui/sheet';
import { GuestDetailsSheet } from '@/components/guests/GuestDetailsSheet';
import { getStatusColor } from '@/lib/booking-utils';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { format } from 'date-fns';
export function BookingsPage() {
  const { t } = useTranslation();
  const bookings = useQuery(api.bookings.list) ?? [];
  const updateStatus = useMutation(api.bookings.updateStatus);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGuestId, setSelectedGuestId] = useState<any>(null);
  const handleBookingComplete = () => {
    setIsWizardOpen(false);
    toast.success('Reservation successfully created!');
  };
  const handleUpdateStatus = async (id: any, status: any, roomId: any) => {
    try {
      await updateStatus({ id, status, roomId });
      toast.success(`Booking marked as ${status}`);
    } catch (e) {
      toast.error('Failed to update status');
    }
  };
  const filteredBookings = bookings.filter(b =>
    b.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.roomNumber.includes(searchQuery)
  );
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">{t('nav.bookings')}</h1>
          <p className="text-muted-foreground">Manage reservations and live guest check-ins.</p>
        </div>
        <Dialog open={isWizardOpen} onOpenChange={setIsWizardOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-2xl h-12 px-6 bg-royal hover:bg-royal-hover shadow-glow font-bold">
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
          placeholder="Search guest or room..."
          className="pl-12 h-14 rounded-2xl bg-white border-none shadow-soft text-lg"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Sheet>
          {filteredBookings.map((booking) => (
            <div key={booking._id} className="bg-white p-6 rounded-[2rem] shadow-soft border border-transparent hover:border-royal/10 transition-all group relative">
              <div className="flex justify-between items-start mb-4">
                <div className="h-12 w-12 rounded-2xl bg-royal/5 flex items-center justify-center text-royal">
                  <Calendar className="h-6 w-6" />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-50">
                      <MoreHorizontal className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="rounded-xl">
                    <DropdownMenuItem onClick={() => handleUpdateStatus(booking._id, 'checked-in', booking.roomId)}>Check In</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleUpdateStatus(booking._id, 'checked-out', booking.roomId)}>Check Out</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleUpdateStatus(booking._id, 'cancelled', booking.roomId)} className="text-destructive">Cancel Booking</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="space-y-1 mb-6">
                <div className="flex items-center justify-between">
                  <SheetTrigger asChild onClick={() => setSelectedGuestId(booking.guestId)}>
                    <h3 className="text-xl font-bold text-slate-800 cursor-pointer hover:text-royal transition-colors flex items-center gap-2">
                      {booking.guestName}
                      <User className="h-4 w-4 text-slate-300" />
                    </h3>
                  </SheetTrigger>
                  <Badge variant="outline" className={cn("rounded-lg px-3 py-1 font-bold border capitalize", getStatusColor(booking.status as any))}>
                    {booking.status}
                  </Badge>
                </div>
                <div className="flex items-center text-slate-500 text-sm gap-2">
                  <MapPin className="h-3 w-3" />
                  Room {booking.roomNumber}
                </div>
              </div>
              <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl mb-4">
                <div className="text-center">
                  <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Check In</p>
                  <p className="text-sm font-bold text-slate-700">{format(booking.checkIn, 'MMM d')}</p>
                </div>
                <div className="w-8 h-px bg-slate-200" />
                <div className="text-center">
                  <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Check Out</p>
                  <p className="text-sm font-bold text-slate-700">{format(booking.checkOut, 'MMM d')}</p>
                </div>
              </div>
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2 text-slate-400">
                  <CreditCard className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Total Balance</span>
                </div>
                <span className="text-lg font-black text-royal">${booking.totalPrice.toLocaleString()}</span>
              </div>
            </div>
          ))}
          <GuestDetailsSheet guestId={selectedGuestId} />
        </Sheet>
      </div>
    </div>
  );
}