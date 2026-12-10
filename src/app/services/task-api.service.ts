import { inject, Injectable, Service } from '@angular/core';
import { Priority, Task } from '../task.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';

interface RemoteToDo {
  id: number;
  title: string;
  completed: boolean;
}

export interface CreateTaskPayload {
  title: string;
  priority: Priority;
  isUrgent: boolean;
  completed: boolean;
  createdAt: number;
}

@Injectable({
  providedIn: 'root',
})
export class TaskApiService {
  private http = inject(HttpClient);

  private readonly baseUrl = 'https://jsonplaceholder.typicode.com/todos';

  fetchSampleTasks(): Observable<Task[]> {
    return this.http.get<RemoteToDo[]>(`${this.baseUrl}?_limit=3`).pipe(
      map((items) =>
        items.map((item, idx) => ({
          id: item.id,
          title: item.title,
          priority: (idx === 0 ? 'High' : idx === 1 ? 'Medium' : 'Low') as Priority,
          isUrgent: idx === 0,
          completed: item.completed,
          createdAt: Date.now() - idx * 1800_000,
        })),
      ),
      catchError(this.handleError),
    );
  }

  createRemoteTask(payload: CreateTaskPayload): Observable<Task> {
    return this.http.post<Task>(this.baseUrl, payload).pipe(
      map((created) => ({
        ...payload,
        ...created,
        id: created.id ?? Date.now(),
      })),
      catchError(this.handleError),
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'Unable to complete the request. Please try again';

    if (error.status === 0) {
      message = 'Network error: Check your connection or backend server status.';
    } else if (error.status === 404) {
      message = 'Requested endpoint was not found (404).';
    } else if (error.status >= 500) {
      message = `Server error (${error.status}). Please try again later.`;
    } else {
      message = 'Request failed with status ${error.status}.';
    }

    return throwError(() => new Error(message));
  }
}
