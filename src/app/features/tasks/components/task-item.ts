import { Component, Input, inject } from '@angular/core';
import { TaskResponse } from '../../../core/models/task.model';
import { TasksService } from '../services/tasks';
import { TasksStore } from '../state/tasks.store';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { NgIf } from '@angular/common';
import { MaterialModule } from '../../../shared/material/material.module';

@Component({
  standalone: true,
  imports: [MatIconModule, NgIf, MaterialModule],
  selector: 'app-task-item',
  templateUrl: './task-item.html',
  styleUrls: ['./task-item.scss']
})
export class TaskItem {
  @Input() task!: TaskResponse;

  private api = inject(TasksService);
  private store = inject(TasksStore);
  private router = inject(Router);

  toggle() {
    this.api.toggleComplete(this.task.id).subscribe(() => {
      this.store.toggleTask(this.task.id);
    });
  }

  delete() {
    this.api.delete(this.task.id).subscribe(() => {
      this.store.removeTask(this.task.id);
    });
  }

  edit() {
    this.router.navigate(['/tasks/edit', this.task.id]);
  }
}
