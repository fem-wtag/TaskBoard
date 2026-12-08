import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { TaskService } from '../services/task.service';
import { Task } from '../task.model';

export const taskResolver: ResolveFn<Task | undefined> = (route) => {
  const taskService = inject(TaskService);
  const id = Number(route.paramMap.get('id'));

  return taskService.tasks().find((t) => t.id === id);
};
