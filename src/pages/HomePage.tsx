import React from 'react';
import { useTranslation } from 'react-i18next';
import { Bed, Calendar, CreditCard, Users, TrendingUp, Briefcase } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { cn } from "@/lib/utils";
const mockChartData = [
  { name: 'Mon', revenue: 4000 },
  { name: 'Tue', revenue: 3000 },
  { name: 'Wed', revenue: 5000 },
  { name: 'Thu', revenue: 4500 },
  { name: 'Fri', revenue: 7000 },
  { name: 'Sat', revenue: 8500 },
  { name: 'Sun', revenue: 6000 },
];
export function HomePage() {
  const { t } = useTranslation();
  const stats = [
    { label: t('dashboard.availableRooms'), value: '12', icon: Bed, color: 'text-green-600', bg: 'bg-green-50' },
    { label: t('dashboard.occupiedRooms'), value: '28', icon: Users, color: 'text-royal', bg: 'bg-blue-50' },
    { label: t('dashboard.todayBookings'), value: '8', icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: t('dashboard.dailyRevenue'), value: '$4,250', icon: CreditCard, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('nav.home')}</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening today at RoyalStay.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-soft rounded-3xl hover:scale-[1.02] transition-transform overflow-hidden">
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
        <Card className="lg:col-span-2 border-none shadow-soft rounded-3xl p-6">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-royal" />
              {t('dashboard.weeklyRevenue')}
            </CardTitle>
          </CardHeader>
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  cursor={{ stroke: '#2563EB', strokeWidth: 2 }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="border-none shadow-soft rounded-3xl p-6 bg-royal text-white">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <div className="space-y-3 mt-4">
            <button className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 transition-colors rounded-2xl text-sm font-semibold text-left flex items-center justify-between group">
              <span>Create New Booking</span>
              <Calendar className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 transition-colors rounded-2xl text-sm font-semibold text-left flex items-center justify-between group">
              <span>View Housekeeping</span>
              <Briefcase className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 transition-colors rounded-2xl text-sm font-semibold text-left flex items-center justify-between group">
              <span>Add Guest Record</span>
              <Users className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="mt-8 p-4 bg-white/10 rounded-2xl border border-white/10">
            <p className="text-xs font-medium text-white/70 uppercase tracking-wider">System Alert</p>
            <p className="text-sm font-bold mt-1">2 rooms pending maintenance since 08:00 AM</p>
          </div>
        </Card>
      </div>
    </div>
  );
}