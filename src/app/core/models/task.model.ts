export interface TaskRequest {
  title: string;
  description?: string | null;
}

export interface TaskResponse {
  id: number;
  title: string;
  description?: string | null;
  isCompleted: boolean;
  createdAt: string;
  completedAt?: string | null;
}
