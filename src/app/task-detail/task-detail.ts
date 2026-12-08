import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PriorityLabelPipe } from '../priority-label-pipe';
import { TaskService } from '../services/task.service';
import { Task } from '../task.model';

@Component({
  imports: [RouterLink, DatePipe, UpperCasePipe, PriorityLabelPipe],
  selector: 'app-task-detail',
  styleUrl: './task-detail.css',
  templateUrl: './task-detail.html',
})
export class TaskDetail {
  private taskService = inject(TaskService);

  id = input<string>();
  task = input<Task>();

  toggleStatus(): void {
    const current = this.task();
    if (current) {
      this.taskService.toggleTask(current.id);
    }
  }
}
