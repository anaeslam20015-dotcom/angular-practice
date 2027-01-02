import { Injectable, signal, inject } from '@angular/core';
import { Alert, NewsItem, Overview, Stat } from './models';
import { ApiService } from './api.service';
import { catchError, finalize, forkJoin, of, take } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DashboardStore {
  private API = inject(ApiService);

  overview = signal<Overview | null>(null);
  news = signal<NewsItem[]>([]);
  stats = signal<Stat[]>([]);
  alerts = signal<Alert[]>([]);

  loading = signal(false);
  errors = signal<string[]>([]);

  private loaded = false;

  load() {
    if (this.loaded || this.loading()) return;

    this.loading.set(true);
    this.errors.set([]);

    forkJoin({
      overview: this.API.getOverview().pipe(
        catchError(() => {
          this.errors.update((e) => [...e, 'overview']);
          return of(null);
        }),
      ),

      news: this.API.getNews().pipe(
        catchError(() => {
          this.errors.update((e) => [...e, 'news']);
          return of([]);
        }),
      ),

      alerts: this.API.getAlerts().pipe(
        catchError(() => {
          this.errors.update((e) => [...e, 'alerts']);
          return of([]);
        }),
      ),

      stats: this.API.getStats().pipe(
        catchError(() => {
          this.errors.update((e) => [...e, 'stats']);
          return of([]);
        }),
      ),
    })
      .pipe(
        take(1),
        finalize(() => {
          this.loading.set(false);
        }),
      )
      .subscribe((data) => {
        this.overview.set(data.overview);
        this.news.set(data.news);
        this.alerts.set(data.alerts);
        this.stats.set(data.stats);

        this.loaded = true;
      });
  }
  refresh() {
    if (this.loading()) return;

    this.loaded = false;
    this.load();
  }
}
