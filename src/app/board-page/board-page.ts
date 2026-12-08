import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskForm } from '../task-form/task-form';
import { TaskItem } from '../task-item/task-item';
import { PrioritySummary } from '../priority-summary/priority-summary';
import { TaskService } from '../services/task.service';

@Component({
  imports: [FormsModule, TaskForm, TaskItem, PrioritySummary],
  selector: 'app-board-page',
  styleUrl: './board-page.css',
  templateUrl: './board-page.html',
})
export class BoardPage {
  protected taskService = inject(TaskService);

  hideCompleted = signal(false);
  searchQuery = signal('');
  reportOutput = signal('');
  showSummary = signal(false);
  hasOpenedSummary = signal(false);

  visibleTasks = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    return this.taskService.tasks().filter((task) => {
      const matchesCompletion = !this.hideCompleted() || !task.completed;
      const matchesSearch = !query || task.title.toLowerCase().includes(query);
      return matchesCompletion && matchesSearch;
    });
  });

  toggleSummary(): void {
    this.hasOpenedSummary.set(true);
    this.showSummary.update((v) => !v);
  }

  exportSummary(): void {
    this.reportOutput.set(this.taskService.generateTextReport());
  }
}
