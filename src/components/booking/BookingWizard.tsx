import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@convex/_generated/api';
import { Calendar as CalendarIcon, User, CreditCard, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { calculateNights, calculateTotalPrice, ROOM_RATES } from '@/lib/booking-utils';
import { toast } from 'sonner';
interface BookingWizardProps {
  onComplete: () => void;
  onCancel: () => void;
}
export function BookingWizard({ onComplete, onCancel }: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    checkIn: undefined as Date | undefined,
    checkOut: undefined as Date | undefined,
    roomType: 'Deluxe Suite',
    roomId: '' as any,
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    passportId: '',
    deposit: 0,
  });
  const availableRooms = useQuery(api.bookings.getAvailableRooms, { roomType: formData.roomType }) ?? [];
  const createBooking = useMutation(api.bookings.create);
  const nights = formData.checkIn && formData.checkOut ? calculateNights(formData.checkIn, formData.checkOut) : 0;
  const totalPrice = calculateTotalPrice(nights, ROOM_RATES[formData.roomType] || 0);
  const nextStep = () => {
    if (step === 1 && (!formData.checkIn || !formData.checkOut || !formData.roomId)) {
      toast.error('Please select dates and an available room');
      return;
    }
    setStep(s => Math.min(s + 1, 4));
  };
  const handleConfirm = async () => {
    setSubmitting(true);
    try {
      await createBooking({
        guest: {
          name: formData.guestName,
          email: formData.guestEmail,
          phone: formData.guestPhone,
          passportId: formData.passportId,
        },
        roomId: formData.roomId,
        checkIn: formData.checkIn!.getTime(),
        checkOut: formData.checkOut!.getTime(),
        totalPrice,
        deposit: formData.deposit,
      });
      onComplete();
    } catch (e) {
      toast.error('Failed to create booking');
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="p-1">
      <div className="flex justify-between mb-8 px-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className={cn("h-10 w-10 rounded-full flex items-center justify-center font-bold", step >= i ? "bg-royal text-white" : "bg-slate-100 text-slate-400")}>
              {step > i ? <CheckCircle className="h-5 w-5" /> : i}
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{i === 1 ? 'Stay' : i === 2 ? 'Guest' : i === 3 ? 'Payment' : 'Confirm'}</span>
          </div>
        ))}
      </div>
      <div className="min-h-[350px]">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2"><CalendarIcon className="h-5 w-5 text-royal" />Select Stay</h3>
              <div className="grid grid-cols-2 gap-4">
                <Popover>
                  <PopoverTrigger asChild><Button variant="outline" className="h-12 rounded-xl">{formData.checkIn ? format(formData.checkIn, 'MMM d') : 'Check-in'}</Button></PopoverTrigger>
                  <PopoverContent><Calendar mode="single" selected={formData.checkIn} onSelect={d => setFormData({...formData, checkIn: d})} /></PopoverContent>
                </Popover>
                <Popover>
                  <PopoverTrigger asChild><Button variant="outline" className="h-12 rounded-xl">{formData.checkOut ? format(formData.checkOut, 'MMM d') : 'Check-out'}</Button></PopoverTrigger>
                  <PopoverContent><Calendar mode="single" selected={formData.checkOut} onSelect={d => setFormData({...formData, checkOut: d})} /></PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label>Room Type</Label>
                <select className="w-full h-12 px-4 rounded-xl border border-input bg-background" value={formData.roomType} onChange={e => setFormData({...formData, roomType: e.target.value})}>
                  {Object.keys(ROOM_RATES).map(type => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Available Rooms</Label>
                <select className="w-full h-12 px-4 rounded-xl border border-input bg-background" value={formData.roomId} onChange={e => setFormData({...formData, roomId: e.target.value as any})}>
                  <option value="">Select a room</option>
                  {availableRooms.map(r => <option key={r._id} value={r._id}>Room {r.number}</option>)}
                </select>
              </div>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
               <h3 className="text-xl font-bold flex items-center gap-2"><User className="h-5 w-5 text-royal" />Guest Info</h3>
               <Input placeholder="Full Name" value={formData.guestName} onChange={e => setFormData({...formData, guestName: e.target.value})} className="h-12 rounded-xl" />
               <Input placeholder="Email" value={formData.guestEmail} onChange={e => setFormData({...formData, guestEmail: e.target.value})} className="h-12 rounded-xl" />
               <Input placeholder="Passport ID" value={formData.passportId} onChange={e => setFormData({...formData, passportId: e.target.value})} className="h-12 rounded-xl" />
            </motion.div>
          )}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2"><CreditCard className="h-5 w-5 text-royal" />Payment</h3>
              <div className="p-6 bg-royal/5 rounded-3xl border border-royal/10 space-y-2">
                <div className="flex justify-between font-bold text-lg"><span>Total</span><span className="text-royal">${totalPrice}</span></div>
                <p className="text-xs text-slate-500">Based on {nights} nights in {formData.roomType}</p>
              </div>
              <Input type="number" placeholder="Deposit Collected" onChange={e => setFormData({...formData, deposit: Number(e.target.value)})} className="h-12 rounded-xl" />
            </motion.div>
          )}
          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-4">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
              <h3 className="text-2xl font-bold">Review & Confirm</h3>
              <p className="text-slate-500">Confirming booking for {formData.guestName} in Room {availableRooms.find(r => r._id === formData.roomId)?.number}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="flex gap-3 mt-10">
        {step > 1 && <Button variant="outline" className="flex-1 h-14 rounded-2xl" onClick={() => setStep(s => s - 1)}>Back</Button>}
        <Button className="flex-[2] h-14 rounded-2xl bg-royal shadow-glow" onClick={step === 4 ? handleConfirm : nextStep} disabled={submitting}>
          {submitting ? 'Creating...' : step === 4 ? 'Confirm Reservation' : 'Continue'}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}