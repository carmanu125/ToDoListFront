import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { TasksService } from '../../services/tasks';
import { TasksStore } from '../../state/tasks.store';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { TaskRequest } from '../../../../core/models/task.model';
import { MatCardActions } from "@angular/material/card";
import { MaterialModule } from '../../../../shared/material/material.module';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, MatButtonModule, MaterialModule],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.scss']
})
export class TaskForm implements OnInit {
  private fb = inject(FormBuilder);
  private api = inject(TasksService);
  private store = inject(TasksStore);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id?: number;

  form = this.fb.group({
    title: [''],
    description: ['']
  });

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) {
      this.api.getById(this.id).subscribe(t => {
        this.form.patchValue(t);
      });
    }
  }

  save() {
const payload: TaskRequest = {
  title: this.form.value.title ?? '',
  description: this.form.value.description ?? ''
};

    if (this.id) {
      this.api.update(this.id, payload).subscribe(res => {
        this.store.updateTask(res);
        this.router.navigate(['/tasks']);
      });
    } else {
      this.api.create(payload).subscribe(res => {
        this.store.addTask(res);
        this.router.navigate(['/tasks']);
      });
    }
  }
}
