import { Routes } from '@angular/router';
import { BoardPage } from './board-page/board-page';
import { TaskDetail } from './task-detail/task-detail';
import { taskExistsGuard } from './guards/task-exists.guard';
import { taskResolver } from './resolvers/task.resolver';

export const routes: Routes = [
  { path: '', redirectTo: 'board', pathMatch: 'full' },
  { path: 'board', component: BoardPage },
  {
    path: 'tasks/:id',
    component: TaskDetail,
    canActivate: [taskExistsGuard],
    resolve: { task: taskResolver },
  },
  { path: '**', redirectTo: 'board' },
];
