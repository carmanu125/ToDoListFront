import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { TasksStore } from '../../state/tasks.store';
import { Router } from '@angular/router';
import { TaskItem } from '../../components/task-item';
import { NgFor, AsyncPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MaterialModule } from '../../../../shared/material/material.module';

@Component({
  standalone: true,
  selector: 'app-task-list',
  imports: [NgFor, AsyncPipe, TaskItem, MatButtonModule, TaskItem, MaterialModule],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.scss']
})
export class TaskList implements OnInit {
  private store = inject(TasksStore);
  private router = inject(Router);

  total = this.store.total;
  completed = this.store.completed;
  pending = this.store.pending;

  filter = signal<'all' | 'completed' | 'pending'>('all');

  tasksFiltered = computed(() => {
    const f = this.filter();
    const tasks = this.store.tasks$();

    switch (f) {
      case 'completed':
        return tasks.filter(t => t.isCompleted);
      case 'pending':
        return tasks.filter(t => !t.isCompleted);
      default:
        return tasks;
    }
  });

  ngOnInit() {
    this.store.loadTasks().subscribe();
  }

  newTask() {
    this.router.navigate(['/tasks/new']);
  }

  setFilter(f: 'all' | 'completed' | 'pending') {
    this.filter.set(f);
  }

  trackById(index: number, item: any) {
    return item.id;
  }
}
