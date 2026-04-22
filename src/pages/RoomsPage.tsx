import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@convex/_generated/api';
import { Bed, CheckCircle2, Clock, Hammer, MoreVertical } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
export function RoomsPage() {
  const { t } = useTranslation();
  const rooms = useQuery(api.rooms.list);
  const updateStatus = useMutation(api.rooms.updateStatus);
  const [filter, setFilter] = useState<string>('all');
  const filteredRooms = rooms?.filter(r => filter === 'all' || r.status === filter) ?? [];
  const handleStatusChange = async (id: any, status: any) => {
    try {
      await updateStatus({ id, status });
      toast.success(`Room status updated to ${status}`);
    } catch (e) {
      toast.error('Failed to update status');
    }
  };
  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'available': return { color: 'bg-green-100 text-green-700', icon: CheckCircle2, label: t('status.available') };
      case 'occupied': return { color: 'bg-blue-100 text-blue-700', icon: Bed, label: t('status.occupied') };
      case 'cleaning': return { color: 'bg-amber-100 text-amber-700', icon: Clock, label: t('status.cleaning') };
      case 'maintenance': return { color: 'bg-red-100 text-red-700', icon: Hammer, label: t('status.maintenance') };
      default: return { color: 'bg-slate-100 text-slate-700', icon: Bed, label: status };
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12 space-y-8 animate-fade-in">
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
      {!rooms ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-48 rounded-3xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {filteredRooms.map((room) => {
            const statusInfo = getStatusInfo(room.status);
            const Icon = statusInfo.icon;
            return (
              <div key={room._id} className="group bg-white rounded-3xl p-6 shadow-soft hover:shadow-deep transition-all duration-300 border border-transparent hover:border-royal/10">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-royal/5">
                    <Bed className="h-6 w-6 text-slate-400 group-hover:text-royal" />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Badge variant="secondary" className={cn("rounded-lg cursor-pointer hover:opacity-80 px-3 py-1 text-xs font-bold", statusInfo.color)}>
                        <Icon className="h-3 w-3 mr-1" />
                        {statusInfo.label}
                      </Badge>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="rounded-xl">
                      <DropdownMenuItem onClick={() => handleStatusChange(room._id, 'available')}>Set Available</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleStatusChange(room._id, 'cleaning')}>Set Cleaning</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleStatusChange(room._id, 'maintenance')}>Set Maintenance</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-slate-800">Room {room.number}</h3>
                  <p className="text-sm font-medium text-slate-500">{room.type}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}