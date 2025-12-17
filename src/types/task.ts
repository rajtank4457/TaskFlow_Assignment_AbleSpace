export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TaskStatus = 'To Do' | 'In Progress' | 'Review' | 'Completed';

export interface Task {
  id: string;
  title: string;
  description: string | null;
  due_date: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  creator_id: string;
  assigned_to_id: string | null;
  created_at: string;
  updated_at: string;
  creator?: {
    id: string;
    email: string;
    full_name: string | null;
  };
  assignee?: {
    id: string;
    email: string;
    full_name: string | null;
  } | null;
}

export interface Notification {
  id: string;
  user_id: string;
  message: string;
  task_id: string | null;
  is_read: boolean;
  created_at: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface TaskFilters {
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  sortBy: 'due_date' | 'created_at' | 'priority';
  sortOrder: 'asc' | 'desc';
}