import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Bed, CheckCircle2, AlertCircle, Clock, Hammer } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
type RoomStatus = 'available' | 'occupied' | 'cleaning' | 'maintenance';
interface Room {
  id: string;
  number: string;
  type: string;
  status: RoomStatus;
}
const mockRooms: Room[] = [
  { id: '1', number: '101', type: 'Deluxe Suite', status: 'available' },
  { id: '2', number: '102', type: 'Single Standard', status: 'occupied' },
  { id: '3', number: '103', type: 'Double Standard', status: 'cleaning' },
  { id: '4', number: '104', type: 'Penthouse', status: 'available' },
  { id: '5', number: '201', type: 'Deluxe Suite', status: 'maintenance' },
  { id: '6', number: '202', type: 'Single Standard', status: 'available' },
  { id: '7', number: '203', type: 'Double Standard', status: 'occupied' },
  { id: '8', number: '204', type: 'Deluxe Suite', status: 'available' },
];
export function RoomsPage() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<string>('all');
  const filteredRooms = filter === 'all' 
    ? mockRooms 
    : mockRooms.filter(r => r.status === filter);
  const getStatusInfo = (status: RoomStatus) => {
    switch (status) {
      case 'available': return { color: 'bg-green-100 text-green-700', icon: CheckCircle2, label: t('status.available') };
      case 'occupied': return { color: 'bg-blue-100 text-blue-700', icon: Bed, label: t('status.occupied') };
      case 'cleaning': return { color: 'bg-amber-100 text-amber-700', icon: Clock, label: t('status.cleaning') };
      case 'maintenance': return { color: 'bg-red-100 text-red-700', icon: Hammer, label: t('status.maintenance') };
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">{t('nav.rooms')}</h1>
          <p className="text-muted-foreground">Manage and track live room statuses across the hotel.</p>
        </div>
        <Tabs defaultValue="all" className="w-full sm:w-auto" onValueChange={setFilter}>
          <TabsList className="bg-slate-100 p-1 rounded-2xl">
            <TabsTrigger value="all" className="rounded-xl px-4">All</TabsTrigger>
            <TabsTrigger value="available" className="rounded-xl px-4">Available</TabsTrigger>
            <TabsTrigger value="occupied" className="rounded-xl px-4">Occupied</TabsTrigger>
            <TabsTrigger value="cleaning" className="rounded-xl px-4">Cleaning</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {filteredRooms.map((room) => {
          const status = getStatusInfo(room.status);
          const Icon = status.icon;
          return (
            <div key={room.id} className="group relative bg-white rounded-3xl p-6 shadow-soft hover:shadow-deep transition-all duration-300 border border-transparent hover:border-royal/10">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-royal/5 transition-colors">
                  <Bed className="h-6 w-6 text-slate-400 group-hover:text-royal transition-colors" />
                </div>
                <Badge variant="secondary" className={cn("rounded-lg border-none px-3 py-1 text-xs font-bold", status.color)}>
                  <Icon className="h-3 w-3 mr-1" />
                  {status.label}
                </Badge>
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-slate-800">Room {room.number}</h3>
                <p className="text-sm font-medium text-slate-500">{room.type}</p>
              </div>
              <div className="mt-6 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                <button className="flex-1 py-2 px-3 bg-royal text-white rounded-xl text-xs font-bold hover:bg-royal-hover transition-colors">
                  Quick Edit
                </button>
                <button className="py-2 px-3 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors">
                  History
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}