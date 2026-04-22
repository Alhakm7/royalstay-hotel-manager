import React from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '@convex/_generated/api';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
interface TaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
export function TaskDialog({ open, onOpenChange }: TaskDialogProps) {
  const rooms = useQuery(api.rooms.list) ?? [];
  const createTask = useMutation(api.tasks.create);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      await createTask({
        roomId: formData.get('roomId') as any,
        type: formData.get('type') as any,
        priority: formData.get('priority') as any,
        description: formData.get('description') as string,
      });
      toast.success('Task created successfully');
      onOpenChange(false);
    } catch (err) {
      toast.error('Failed to create task');
    }
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-royal">Report New Issue</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="roomId">Select Room</Label>
            <Select name="roomId" required>
              <SelectTrigger className="rounded-xl h-12">
                <SelectValue placeholder="Which room?" />
              </SelectTrigger>
              <SelectContent>
                {rooms.map(room => (
                  <SelectItem key={room._id} value={room._id}>Room {room.number}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Task Type</Label>
              <Select name="type" defaultValue="maintenance">
                <SelectTrigger className="rounded-xl h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cleaning">Cleaning</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select name="priority" defaultValue="medium">
                <SelectTrigger className="rounded-xl h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea 
              name="description" 
              placeholder="Describe the cleaning needed or maintenance issue..." 
              className="rounded-xl min-h-[100px]"
              required
            />
          </div>
          <Button type="submit" className="w-full h-12 rounded-2xl bg-royal shadow-glow text-lg font-bold">
            Create Task
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}