import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useMyTasks } from '@/hooks/useTasks';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  ListTodo, 
  UserCheck, 
  AlertTriangle, 
  ArrowRight,
  Calendar,
  Clock
} from 'lucide-react';
import { format } from 'date-fns';
import { Task } from '@/types/task';

function TaskPreviewCard({ task, showCreator = false }: { task: Task; showCreator?: boolean }) {
  const navigate = useNavigate();

  return (
    <div 
      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted cursor-pointer transition-colors"
      onClick={() => navigate('/tasks')}
    >
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{task.title}</p>
        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
          {task.due_date && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {format(new Date(task.due_date), 'MMM d')}
            </span>
          )}
          {showCreator && task.creator && (
            <span>by {task.creator.full_name || task.creator.email}</span>
          )}
        </div>
      </div>
      <Badge variant="outline" className="ml-2 shrink-0">
        {task.status}
      </Badge>
    </div>
  );
}

function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  color 
}: { 
  title: string; 
  value: number; 
  icon: React.ElementType; 
  color: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-6">
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold font-display">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const { profile } = useAuth();
  const { data: myTasks, isLoading } = useMyTasks();
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        {/* Welcome Section */}
        <div className="space-y-1">
          <h1 className="text-3xl font-display font-bold">
            Welcome back, {profile?.full_name?.split(' ')[0] || 'there'}!
          </h1>
          <p className="text-muted-foreground">
            Here's an overview of your tasks
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            title="Assigned to Me"
            value={myTasks?.assigned.length || 0}
            icon={UserCheck}
            color="bg-info/10 text-info"
          />
          <StatCard
            title="Created by Me"
            value={myTasks?.created.length || 0}
            icon={ListTodo}
            color="bg-primary/10 text-primary"
          />
          <StatCard
            title="Overdue"
            value={myTasks?.overdue.length || 0}
            icon={AlertTriangle}
            color="bg-destructive/10 text-destructive"
          />
        </div>

        {/* Task Sections */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Assigned to Me */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-display flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-info" />
                Assigned to Me
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={() => navigate('/tasks')}>
                View All <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : myTasks?.assigned.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No tasks assigned to you
                </p>
              ) : (
                <div className="space-y-2">
                  {myTasks?.assigned.slice(0, 5).map((task) => (
                    <TaskPreviewCard key={task.id} task={task} showCreator />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Created by Me */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-display flex items-center gap-2">
                <ListTodo className="h-5 w-5 text-primary" />
                Created by Me
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={() => navigate('/tasks')}>
                View All <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : myTasks?.created.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No tasks created yet
                </p>
              ) : (
                <div className="space-y-2">
                  {myTasks?.created.slice(0, 5).map((task) => (
                    <TaskPreviewCard key={task.id} task={task} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Overdue Tasks */}
        {myTasks?.overdue && myTasks.overdue.length > 0 && (
          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                Overdue Tasks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {myTasks.overdue.slice(0, 5).map((task) => (
                  <TaskPreviewCard key={task.id} task={task} />
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}