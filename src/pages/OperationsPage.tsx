import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@convex/_generated/api';
import { Briefcase, CheckCircle, Clock, Hammer, Plus, AlertCircle } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TaskDialog } from '@/components/operations/TaskDialog';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
export function OperationsPage() {
  const { t } = useTranslation();
  const tasks = useQuery(api.tasks.list) ?? [];
  const updateStatus = useMutation(api.tasks.updateStatus);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const handleStatusUpdate = async (id: any, status: any) => {
    try {
      await updateStatus({ id, status });
      toast.success('Task status updated');
    } catch (e) {
      toast.error('Failed to update task');
    }
  };
  const getPriorityColor = (p: string) => {
    switch(p) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };
  const renderTask = (task: any) => (
    <div key={task._id} className="bg-white p-6 rounded-3xl shadow-soft border border-slate-100 hover:shadow-deep transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-1">
          <h3 className="font-bold text-lg">Room {task.roomNumber}</h3>
          <p className="text-sm text-slate-500">{task.description}</p>
        </div>
        <Badge className={cn("capitalize rounded-lg", getPriorityColor(task.priority))}>
          {task.priority}
        </Badge>
      </div>
      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center gap-2">
          {task.status === 'pending' && <Clock className="h-4 w-4 text-amber-500" />}
          {task.status === 'in-progress' && <Hammer className="h-4 w-4 text-blue-500 animate-pulse" />}
          {task.status === 'completed' && <CheckCircle className="h-4 w-4 text-emerald-500" />}
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{task.status}</span>
        </div>
        <div className="flex gap-2">
          {task.status === 'pending' && (
            <Button size="sm" variant="outline" className="rounded-xl" onClick={() => handleStatusUpdate(task._id, 'in-progress')}>Start</Button>
          )}
          {task.status === 'in-progress' && (
            <Button size="sm" className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white" onClick={() => handleStatusUpdate(task._id, 'completed')}>Complete</Button>
          )}
        </div>
      </div>
    </div>
  );
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">{t('nav.operations')}</h1>
          <p className="text-muted-foreground">Manage real-time hotel maintenance and housekeeping tasks.</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="rounded-2xl h-12 px-6 bg-royal hover:bg-royal-hover shadow-glow">
          <Plus className="h-5 w-5 mr-2" />
          Report Issue
        </Button>
      </div>
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-slate-100 p-1 rounded-2xl mb-8">
          <TabsTrigger value="all" className="rounded-xl px-6">All Tasks</TabsTrigger>
          <TabsTrigger value="cleaning" className="rounded-xl px-6">Housekeeping</TabsTrigger>
          <TabsTrigger value="maintenance" className="rounded-xl px-6">Maintenance</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.length > 0 ? tasks.map(renderTask) : (
            <div className="col-span-full py-20 text-center opacity-50">
              <CheckCircle className="h-12 w-12 mx-auto text-emerald-400 mb-4" />
              <p>No active tasks found!</p>
            </div>
          )}
        </TabsContent>
        <TabsContent value="cleaning" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.filter(t => t.type === 'cleaning').map(renderTask)}
        </TabsContent>
        <TabsContent value="maintenance" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.filter(t => t.type === 'maintenance').map(renderTask)}
        </TabsContent>
      </Tabs>
      <TaskDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  );
}