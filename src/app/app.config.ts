import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { DatePipe } from '@angular/common';
import { PriorityLabelPipe } from './priority-label-pipe';
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    DatePipe,
    PriorityLabelPipe,
    provideRouter(routes),
    provideHttpClient(withFetch()),
  ],
};
