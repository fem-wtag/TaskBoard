import { Component, computed, inject } from '@angular/core';
import { TaskService } from '../services/task.service';

@Component({
  imports: [],
  selector: 'app-priority-summary',
  styleUrl: './priority-summary.css',
  templateUrl: './priority-summary.html',
})
export class PrioritySummary {
  private taskService = inject(TaskService);

  counts = computed(() => {
    const tasks = this.taskService.tasks();
    return {
      high: tasks.filter((t) => t.priority === 'High').length,
      medium: tasks.filter((t) => t.priority === 'Medium').length,
      low: tasks.filter((t) => t.priority === 'Low').length,
      urgent: tasks.filter((t) => t.isUrgent).length,
    };
  });
}
