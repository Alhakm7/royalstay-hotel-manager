import React from 'react';
import { useTranslation } from 'react-i18next';
import { Briefcase, CheckCircle } from 'lucide-react';
export function OperationsPage() {
  const { t } = useTranslation();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('nav.operations')}</h1>
        <p className="text-muted-foreground">Housekeeping, maintenance, and daily staff tasks.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-[2rem] p-8 shadow-soft border border-slate-50">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">Today's Tasks</h3>
            <span className="text-xs font-bold px-3 py-1 bg-royal/10 text-royal rounded-full">0 Pending</span>
          </div>
          <div className="flex flex-col items-center justify-center py-10 opacity-50">
            <CheckCircle className="h-12 w-12 text-emerald-400 mb-4" />
            <p className="text-sm font-medium text-slate-500 text-center">All tasks completed for the current shift!</p>
          </div>
        </div>
        <div className="bg-royal rounded-[2rem] p-8 shadow-soft text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Staff Directory</h3>
            <p className="text-white/70 text-sm mb-6">Manage shifts and assign rooms to cleaning teams.</p>
            <div className="h-20 w-20 rounded-3xl bg-white/10 flex items-center justify-center">
              <Briefcase className="h-8 w-8 text-white/50" />
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
        </div>
      </div>
    </div>
  );
}