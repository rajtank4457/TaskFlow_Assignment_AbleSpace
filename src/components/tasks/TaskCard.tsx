import { Task, TaskPriority, TaskStatus } from '@/types/task';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Calendar, 
  Clock, 
  Edit, 
  Trash2, 
  User,
  AlertCircle
} from 'lucide-react';
import { format, isPast, isToday } from 'date-fns';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  isOwner: boolean;
}

const priorityColors: Record<TaskPriority, string> = {
  Low: 'bg-priority-low/10 text-priority-low border-priority-low/20',
  Medium: 'bg-priority-medium/10 text-priority-medium border-priority-medium/20',
  High: 'bg-priority-high/10 text-priority-high border-priority-high/20',
  Urgent: 'bg-priority-urgent/10 text-priority-urgent border-priority-urgent/20',
};

const statusColors: Record<TaskStatus, string> = {
  'To Do': 'bg-status-todo/10 text-status-todo border-status-todo/20',
  'In Progress': 'bg-status-progress/10 text-status-progress border-status-progress/20',
  'Review': 'bg-status-review/10 text-status-review border-status-review/20',
  'Completed': 'bg-status-completed/10 text-status-completed border-status-completed/20',
};

export function TaskCard({ task, onEdit, onDelete, isOwner }: TaskCardProps) {
  const isOverdue = task.due_date && isPast(new Date(task.due_date)) && task.status !== 'Completed';
  const isDueToday = task.due_date && isToday(new Date(task.due_date));

  const getInitials = (name: string | null, email: string) => {
    if (name) {
      return name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return email[0].toUpperCase();
  };

  return (
    <Card className={cn(
      "group transition-all duration-200 hover:shadow-lg animate-fade-in",
      isOverdue && "ring-2 ring-destructive/50"
    )}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-foreground line-clamp-2 flex-1">
            {task.title}
          </h3>
          {(isOwner || task.assigned_to_id) && (
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onEdit(task)}
              >
                <Edit className="h-4 w-4" />
              </Button>
              {isOwner && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  onClick={() => onDelete(task.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mt-2">
          <Badge variant="outline" className={priorityColors[task.priority]}>
            {task.priority}
          </Badge>
          <Badge variant="outline" className={statusColors[task.status]}>
            {task.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {task.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {task.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          {task.due_date && (
            <div className={cn(
              "flex items-center gap-1.5",
              isOverdue && "text-destructive",
              isDueToday && !isOverdue && "text-warning"
            )}>
              {isOverdue ? (
                <AlertCircle className="h-4 w-4" />
              ) : (
                <Calendar className="h-4 w-4" />
              )}
              <span>
                {isOverdue ? 'Overdue: ' : isDueToday ? 'Due today: ' : ''}
                {format(new Date(task.due_date), 'MMM d, yyyy')}
              </span>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{format(new Date(task.created_at), 'MMM d')}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs bg-primary/10 text-primary">
                {getInitials(task.creator?.full_name || null, task.creator?.email || '')}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground">
              {task.creator?.full_name || task.creator?.email}
            </span>
          </div>

          {task.assignee && (
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs bg-accent text-accent-foreground">
                  {getInitials(task.assignee.full_name, task.assignee.email)}
                </AvatarFallback>
              </Avatar>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}