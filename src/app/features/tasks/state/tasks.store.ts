import { Injectable, signal, computed } from '@angular/core';
import { TasksService } from '../services/tasks';
import { TaskResponse } from '../../../core/models/task.model';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TasksStore {
  private tasksSignal = signal<TaskResponse[]>([]);
  tasks$ = this.tasksSignal.asReadonly();

  total = computed(() => this.tasksSignal().length);
  completed = computed(() => this.tasksSignal().filter(t => t.isCompleted).length);
  pending = computed(() => this.total() - this.completed());

  constructor(private api: TasksService) {}

  loadTasks() {
    return this.api.getAll().pipe(
      tap(list => this.tasksSignal.set(list))
    );
  }

  addTask(task: TaskResponse) {
    this.tasksSignal.update(t => [...t, task]);
  }

  updateTask(updated: TaskResponse) {
    this.tasksSignal.update(tasks =>
      tasks.map(t => (t.id === updated.id ? updated : t))
    );
  }

  removeTask(id: number) {
    this.tasksSignal.update(tasks => tasks.filter(t => t.id !== id));
  }

  toggleTask(id: number) {
    this.tasksSignal.update(tasks =>
      tasks.map(t =>
        t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
      )
    );
  }
}
