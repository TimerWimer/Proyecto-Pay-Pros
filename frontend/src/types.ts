export type User = {
  id: number;
  email: string;
  name?: string;
};

export type TaskStatus = 'PENDING' | 'COMPLETED';

export type Task = {
  id: number;
  title: string;
  description?: string | null;
  dueDate?: string | null;
  status: TaskStatus;
  userId: number;
  createdAt: string;
  updatedAt: string;
};