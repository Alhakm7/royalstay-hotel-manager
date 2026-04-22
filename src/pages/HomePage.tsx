import React from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@convex/_generated/api';
import { Bed, Calendar, CreditCard, Users, TrendingUp, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Button } from '@/components/ui/button';
import { cn } from "@/lib/utils";
import { toast } from 'sonner';
export function HomePage() {
  const { t } = useTranslation();
  const rooms = useQuery(api.rooms.list) ?? [];
  const seed = useMutation(api.rooms.seed);
  const availableCount = rooms.filter(r => r.status === 'available').length;
  const occupiedCount = rooms.filter(r => r.status === 'occupied').length;
  const stats = [
    { label: t('dashboard.availableRooms'), value: availableCount.toString(), icon: Bed, color: 'text-green-600', bg: 'bg-green-50' },
    { label: t('dashboard.occupiedRooms'), value: occupiedCount.toString(), icon: Users, color: 'text-royal', bg: 'bg-blue-50' },
    { label: t('dashboard.todayBookings'), value: '8', icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: t('dashboard.dailyRevenue'), value: '$4,250', icon: CreditCard, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];
  const handleSeed = async () => {
    try {
      await seed();
      toast.success('Demo environment initialized!');
    } catch (e) {
      toast.error('Failed to seed data');
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">{t('nav.home')}</h1>
          <p className="text-muted-foreground">Welcome back! Real-time operations status for RoyalStay.</p>
        </div>
        {rooms.length === 0 && (
          <Button onClick={handleSeed} className="rounded-2xl bg-royal shadow-glow animate-pulse">
            <Sparkles className="mr-2 h-4 w-4" />
            Seed Demo Data
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-soft rounded-3xl overflow-hidden">
            <CardContent className="p-6 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={cn("p-4 rounded-2xl", stat.bg)}>
                <stat.icon className={cn("h-6 w-6", stat.color)} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-soft rounded-3xl p-6 h-[400px]">
          <CardHeader className="px-0 pt-0">
             <CardTitle className="text-lg flex items-center gap-2"><TrendingUp className="h-5 w-5 text-royal" /> {t('dashboard.weeklyRevenue')}</CardTitle>
          </CardHeader>
          <ResponsiveContainer width="100%" height="90%">
            <AreaChart data={[{n:'M',r:4000},{n:'T',r:3000},{n:'W',r:5000},{n:'T',r:4500},{n:'F',r:7000},{n:'S',r:8500},{n:'S',r:6000}]}>
              <CartesianGrid vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="n" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="r" stroke="#2563EB" strokeWidth={3} fill="#2563EB" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card className="border-none shadow-soft rounded-3xl p-6 bg-royal text-white">
           <CardTitle className="mb-4">Operational Status</CardTitle>
           <p className="text-sm text-white/80 mb-6">Hotel occupancy is at {(occupiedCount / (rooms.length || 1) * 100).toFixed(0)}% today.</p>
           <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
             <h4 className="font-bold text-sm mb-1">Housekeeping</h4>
             <p className="text-xs text-white/60">3 rooms awaiting cleaning</p>
           </div>
        </Card>
      </div>
    </div>
  );
}