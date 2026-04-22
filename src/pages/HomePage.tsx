import React from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@convex/_generated/api';
import { Bed, Calendar, CreditCard, Users, TrendingUp, Sparkles, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Button } from '@/components/ui/button';
import { cn } from "@/lib/utils";
import { toast } from 'sonner';
import { startOfDay, endOfDay, isWithinInterval, subDays, format } from 'date-fns';
export function HomePage() {
  const { t } = useTranslation();
  const rooms = useQuery(api.rooms.list) ?? [];
  const bookings = useQuery(api.bookings.list) ?? [];
  const tasks = useQuery(api.tasks.list) ?? [];
  const seed = useMutation(api.rooms.seed);
  const availableCount = rooms.filter(r => r.status === 'available').length;
  const occupiedCount = rooms.filter(r => r.status === 'occupied').length;
  const pendingTasks = tasks.filter(t => t.status !== 'completed').length;
  const today = new Date();
  const todayInterval = { start: startOfDay(today), end: endOfDay(today) };
  const todayBookings = bookings.filter(b => 
    isWithinInterval(new Date(b.checkIn), todayInterval)
  );
  const dailyRevenue = todayBookings.reduce((sum, b) => sum + b.totalPrice, 0);
  // Chart Data: Last 7 days
  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const d = subDays(today, 6 - i);
    const dayInterval = { start: startOfDay(d), end: endOfDay(d) };
    const dayRev = bookings
      .filter(b => isWithinInterval(new Date(b.checkIn), dayInterval))
      .reduce((sum, b) => sum + b.totalPrice, 0);
    return {
      name: format(d, 'EEE'),
      revenue: dayRev
    };
  });
  const stats = [
    { label: t('dashboard.availableRooms'), value: availableCount.toString(), icon: Bed, color: 'text-green-600', bg: 'bg-green-50' },
    { label: t('dashboard.occupiedRooms'), value: occupiedCount.toString(), icon: Users, color: 'text-royal', bg: 'bg-blue-50' },
    { label: t('dashboard.todayBookings'), value: todayBookings.length.toString(), icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: t('dashboard.dailyRevenue'), value: `$${dailyRevenue.toLocaleString()}`, icon: CreditCard, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];
  const handleSeed = async () => {
    try {
      await seed();
      toast.success('Demo environment initialized!');
    } catch (e) {
      toast.error('Failed to seed data');
    }
  };
  const occupancyRate = rooms.length > 0 ? (occupiedCount / rooms.length) * 100 : 0;
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">{t('nav.home')}</h1>
          <p className="text-muted-foreground">Comprehensive real-time analytics for RoyalStay operations.</p>
        </div>
        {rooms.length === 0 && (
          <Button onClick={handleSeed} className="rounded-2xl bg-royal shadow-glow animate-pulse px-6 py-6 h-auto text-lg font-bold">
            <Sparkles className="mr-2 h-5 w-5" />
            Seed Demo Data
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-soft rounded-[2rem] overflow-hidden hover:scale-[1.02] transition-transform duration-300">
            <CardContent className="p-8 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                <p className="text-3xl font-extrabold text-slate-800">{stat.value}</p>
              </div>
              <div className={cn("p-4 rounded-2xl", stat.bg)}>
                <stat.icon className={cn("h-7 w-7", stat.color)} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-soft rounded-[2.5rem] p-8 h-[450px]">
          <CardHeader className="px-0 pt-0 mb-6">
             <CardTitle className="text-xl font-bold flex items-center gap-2 text-slate-800">
               <TrendingUp className="h-6 w-6 text-royal" /> 
               {t('dashboard.weeklyRevenue')}
             </CardTitle>
          </CardHeader>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#f1f5f9" strokeDasharray="3 3" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card className="border-none shadow-soft rounded-[2.5rem] p-8 bg-royal text-white relative overflow-hidden flex flex-col justify-between">
           <div className="relative z-10">
             <CardTitle className="mb-6 text-xl font-bold flex items-center gap-2">
               <Activity className="h-5 w-5" /> 
               Live Pulse
             </CardTitle>
             <div className="space-y-6">
               <div>
                 <p className="text-sm text-white/70 mb-2 uppercase tracking-widest font-bold">Occupancy</p>
                 <div className="flex items-end gap-2">
                   <p className="text-5xl font-black">{occupancyRate.toFixed(0)}%</p>
                   <p className="text-white/60 mb-1 font-medium">Capacity</p>
                 </div>
               </div>
               <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                 <div className="h-full bg-white transition-all duration-1000" style={{ width: `${occupancyRate}%` }} />
               </div>
             </div>
           </div>
           <div className="relative z-10 mt-8 space-y-3">
             <div className="p-5 bg-white/10 rounded-3xl border border-white/10 flex items-center justify-between">
               <div>
                 <h4 className="font-bold text-sm">Housekeeping</h4>
                 <p className="text-xs text-white/60">{pendingTasks} active tasks</p>
               </div>
               <Activity className="h-5 w-5 text-white/30" />
             </div>
           </div>
           {/* Decorative elements */}
           <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
           <div className="absolute top-10 right-10 w-20 h-20 bg-white/5 rounded-full blur-2xl" />
        </Card>
      </div>
    </div>
  );
}