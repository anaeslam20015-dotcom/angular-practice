import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Alert, NewsItem, Overview, Stat } from './models';

const API = 'http://localhost:4000';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  getOverview() {
    return this.http.get<Overview>(`${API}/overview`);
  }

  getStats() {
    return this.http.get<Stat[]>(`${API}/stats`);
  }

  getNews() {
    return this.http.get<NewsItem[]>(`${API}/news`);
  }

  // This endpoint does not exist in the mock API, so it always fails (404).
  // It is there on purpose: a dashboard must still work when one request fails.
  getAlerts() {
    return this.http.get<Alert[]>(`${API}/alerts`);
  }
}
