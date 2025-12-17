import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Task, TaskPriority, TaskStatus, TaskFilters } from '@/types/task';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect } from 'react';
import { toast } from 'sonner';

interface CreateTaskData {
  title: string;
  description?: string;
  due_date?: string;
  priority: TaskPriority;
  status: TaskStatus;
  assigned_to_id?: string;
}

interface UpdateTaskData extends Partial<CreateTaskData> {
  id: string;
}

export function useTasks(filters?: TaskFilters) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Set up realtime subscription
  useEffect(() => {
    const channel = supabase
      .channel('tasks-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tasks',
        },
        (payload) => {
          console.log('Task change:', payload);
          queryClient.invalidateQueries({ queryKey: ['tasks'] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const tasksQuery = useQuery({
    queryKey: ['tasks', filters],
    queryFn: async () => {
      let query = supabase
        .from('tasks')
        .select(`
          *,
          creator:profiles!tasks_creator_id_fkey(id, email, full_name),
          assignee:profiles!tasks_assigned_to_id_fkey(id, email, full_name)
        `);

      if (filters) {
        if (filters.status !== 'all') {
          query = query.eq('status', filters.status);
        }
        if (filters.priority !== 'all') {
          query = query.eq('priority', filters.priority);
        }

        const order = filters.sortOrder === 'asc' ? true : false;
        if (filters.sortBy === 'priority') {
          // Custom priority ordering
          query = query.order('created_at', { ascending: order });
        } else {
          query = query.order(filters.sortBy, { ascending: order, nullsFirst: false });
        }
      } else {
        query = query.order('created_at', { ascending: false });
      }

      const { data, error } = await query;

      if (error) throw error;
      return data as Task[];
    },
    enabled: !!user,
  });

  const createTask = useMutation({
    mutationFn: async (taskData: CreateTaskData) => {
      if (!user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('tasks')
        .insert({
          ...taskData,
          creator_id: user.id,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task created successfully');
    },
    onError: (error) => {
      toast.error('Failed to create task: ' + error.message);
    },
  });

  const updateTask = useMutation({
    mutationFn: async ({ id, ...taskData }: UpdateTaskData) => {
      const { data, error } = await supabase
        .from('tasks')
        .update(taskData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task updated successfully');
    },
    onError: (error) => {
      toast.error('Failed to update task: ' + error.message);
    },
  });

  const deleteTask = useMutation({
    mutationFn: async (taskId: string) => {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task deleted successfully');
    },
    onError: (error) => {
      toast.error('Failed to delete task: ' + error.message);
    },
  });

  return {
    tasks: tasksQuery.data || [],
    isLoading: tasksQuery.isLoading,
    error: tasksQuery.error,
    createTask,
    updateTask,
    deleteTask,
  };
}

export function useMyTasks() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['my-tasks', user?.id],
    queryFn: async () => {
      if (!user) return { assigned: [], created: [], overdue: [] };

      const now = new Date().toISOString();

      const [assignedResult, createdResult, overdueResult] = await Promise.all([
        supabase
          .from('tasks')
          .select(`
            *,
            creator:profiles!tasks_creator_id_fkey(id, email, full_name),
            assignee:profiles!tasks_assigned_to_id_fkey(id, email, full_name)
          `)
          .eq('assigned_to_id', user.id)
          .order('due_date', { ascending: true }),
        supabase
          .from('tasks')
          .select(`
            *,
            creator:profiles!tasks_creator_id_fkey(id, email, full_name),
            assignee:profiles!tasks_assigned_to_id_fkey(id, email, full_name)
          `)
          .eq('creator_id', user.id)
          .order('created_at', { ascending: false }),
        supabase
          .from('tasks')
          .select(`
            *,
            creator:profiles!tasks_creator_id_fkey(id, email, full_name),
            assignee:profiles!tasks_assigned_to_id_fkey(id, email, full_name)
          `)
          .lt('due_date', now)
          .neq('status', 'Completed')
          .or(`assigned_to_id.eq.${user.id},creator_id.eq.${user.id}`)
          .order('due_date', { ascending: true }),
      ]);

      return {
        assigned: (assignedResult.data || []) as Task[],
        created: (createdResult.data || []) as Task[],
        overdue: (overdueResult.data || []) as Task[],
      };
    },
    enabled: !!user,
  });
}