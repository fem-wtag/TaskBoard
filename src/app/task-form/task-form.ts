import { Component, inject, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Priority, Task } from '../task.model';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  styleUrl: './task-form.css',
  templateUrl: './task-form.html',
})
export class TaskForm {
  private taskService = inject(TaskService);

  taskForm = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    priority: new FormControl<Priority>('Medium', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    isUrgent: new FormControl(false, {
      nonNullable: true,
    }),
    sendToApi: new FormControl(false, {
      nonNullable: true,
    }),
  });

  get titleControl(): FormControl<string> {
    return this.taskForm.controls.title;
  }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const { title, priority, isUrgent, sendToApi } = this.taskForm.getRawValue();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const payload = {
      title: trimmedTitle,
      priority,
      isUrgent,
      completed: false,
      createdAt: Date.now(),
    };

    if (sendToApi) {
      this.taskService.addTaskViaApi(payload);
    } else {
      this.taskService.addTask({
        id: Date.now(),
        ...payload,
      });
    }

    this.taskForm.reset({
      title: '',
      priority: 'Medium',
      isUrgent: false,
      sendToApi: false,
    });
  }
}
