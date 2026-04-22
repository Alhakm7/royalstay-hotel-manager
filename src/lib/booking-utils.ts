import { differenceInDays, format } from "date-fns";
export type BookingStatus = 'confirmed' | 'pending' | 'checked-in' | 'cancelled' | 'checked-out';
export function calculateNights(checkIn: Date, checkOut: Date): number {
  const nights = differenceInDays(checkOut, checkIn);
  return nights > 0 ? nights : 0;
}
export function calculateTotalPrice(nights: number, ratePerNight: number): number {
  return nights * ratePerNight;
}
export function getStatusColor(status: BookingStatus): string {
  switch (status) {
    case 'confirmed':
      return 'bg-green-100 text-green-700 border-green-200';
    case 'checked-in':
      return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'pending':
      return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'cancelled':
      return 'bg-red-100 text-red-700 border-red-200';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
}
export const ROOM_RATES: Record<string, number> = {
  'Single Standard': 120,
  'Double Standard': 180,
  'Deluxe Suite': 350,
  'Penthouse': 850,
};