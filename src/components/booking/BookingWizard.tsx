import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, User, CreditCard, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { calculateNights, calculateTotalPrice, ROOM_RATES } from '@/lib/booking-utils';
interface BookingWizardProps {
  onComplete: (data: any) => void;
  onCancel: () => void;
}
export function BookingWizard({ onComplete, onCancel }: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    checkIn: undefined as Date | undefined,
    checkOut: undefined as Date | undefined,
    roomType: 'Deluxe Suite',
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    passportId: '',
    deposit: 0,
  });
  const nights = formData.checkIn && formData.checkOut ? calculateNights(formData.checkIn, formData.checkOut) : 0;
  const totalPrice = calculateTotalPrice(nights, ROOM_RATES[formData.roomType] || 0);
  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0
    })
  };
  return (
    <div className="p-1">
      <div className="flex justify-between mb-8 px-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className={cn(
              "h-10 w-10 rounded-full flex items-center justify-center font-bold transition-colors",
              step >= i ? "bg-royal text-white shadow-glow" : "bg-slate-100 text-slate-400"
            )}>
              {step > i ? <CheckCircle className="h-5 w-5" /> : i}
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {i === 1 ? 'Stay' : i === 2 ? 'Guest' : i === 3 ? 'Payment' : 'Confirm'}
            </span>
          </div>
        ))}
      </div>
      <div className="min-h-[350px] relative">
        <AnimatePresence mode="wait" custom={step}>
          <motion.div
            key={step}
            custom={step}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="space-y-6"
          >
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5 text-royal" />
                  Select Stay Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Check-in</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start rounded-xl h-12">
                          {formData.checkIn ? format(formData.checkIn, 'PPP') : 'Select Date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={formData.checkIn} onSelect={(d) => setFormData({...formData, checkIn: d})} />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <Label>Check-out</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start rounded-xl h-12">
                          {formData.checkOut ? format(formData.checkOut, 'PPP') : 'Select Date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={formData.checkOut} onSelect={(d) => setFormData({...formData, checkOut: d})} />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Room Type</Label>
                  <select 
                    className="w-full h-12 px-4 rounded-xl border border-input bg-background"
                    value={formData.roomType}
                    onChange={(e) => setFormData({...formData, roomType: e.target.value})}
                  >
                    {Object.keys(ROOM_RATES).map(type => <option key={type} value={type}>{type} (${ROOM_RATES[type]}/night)</option>)}
                  </select>
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <User className="h-5 w-5 text-royal" />
                  Guest Information
                </h3>
                <div className="space-y-3">
                  <Input 
                    placeholder="Full Guest Name" 
                    className="h-12 rounded-xl" 
                    value={formData.guestName}
                    onChange={(e) => setFormData({...formData, guestName: e.target.value})}
                  />
                  <Input 
                    placeholder="Email Address" 
                    className="h-12 rounded-xl" 
                    value={formData.guestEmail}
                    onChange={(e) => setFormData({...formData, guestEmail: e.target.value})}
                  />
                  <Input 
                    placeholder="Phone Number" 
                    className="h-12 rounded-xl" 
                    value={formData.guestPhone}
                    onChange={(e) => setFormData({...formData, guestPhone: e.target.value})}
                  />
                  <Input 
                    placeholder="Passport / ID Number" 
                    className="h-12 rounded-xl" 
                    value={formData.passportId}
                    onChange={(e) => setFormData({...formData, passportId: e.target.value})}
                  />
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-royal" />
                  Pricing & Deposit
                </h3>
                <div className="p-6 bg-royal/5 rounded-3xl space-y-3 border border-royal/10">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Rate ({formData.roomType})</span>
                    <span className="font-bold">${ROOM_RATES[formData.roomType]}/night</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Stay Duration</span>
                    <span className="font-bold">{nights} Nights</span>
                  </div>
                  <div className="h-px bg-royal/10 my-2" />
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total Estimated</span>
                    <span className="font-bold text-royal">${totalPrice}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Initial Deposit Collected</Label>
                  <Input 
                    type="number" 
                    className="h-12 rounded-xl" 
                    placeholder="0.00"
                    value={formData.deposit}
                    onChange={(e) => setFormData({...formData, deposit: Number(e.target.value)})}
                  />
                </div>
              </div>
            )}
            {step === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex p-3 bg-green-50 rounded-full mb-2">
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold">Review Booking</h3>
                </div>
                <div className="bg-white rounded-3xl p-6 border-2 border-slate-50 space-y-4">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
                    <div>
                      <p className="text-slate-400">Guest</p>
                      <p className="font-bold text-slate-800">{formData.guestName}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Dates</p>
                      <p className="font-bold text-slate-800">
                        {formData.checkIn && format(formData.checkIn, 'MMM d')} - {formData.checkOut && format(formData.checkOut, 'MMM d')}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400">Room</p>
                      <p className="font-bold text-slate-800">{formData.roomType}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Balance Due</p>
                      <p className="font-bold text-royal">${totalPrice - formData.deposit}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex gap-3 mt-10">
        {step > 1 && (
          <Button variant="outline" className="flex-1 rounded-2xl h-14 font-bold" onClick={prevStep}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
        )}
        <Button 
          className="flex-[2] rounded-2xl h-14 bg-royal hover:bg-royal-hover font-bold shadow-glow"
          onClick={step === 4 ? () => onComplete(formData) : nextStep}
        >
          {step === 4 ? 'Confirm Reservation' : 'Continue'}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}