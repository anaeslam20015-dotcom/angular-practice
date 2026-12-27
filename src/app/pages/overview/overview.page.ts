import { Component, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { interval } from 'rxjs';
import { ApiService } from '../../core/api.service';
import { Alert, Overview, Stat } from '../../core/models';

// Starter version. It works, but:
// - requests are nested and run one after another,
// - one failed request (alerts) stops the stats from showing,
// - the refresh timer is never stopped when you leave the page.
@Component({
  selector: 'app-overview-page',
  imports: [CurrencyPipe],
  templateUrl: './overview.page.html',
})
export class OverviewPage implements OnInit {
  private api = inject(ApiService);

  overview?: Overview;
  stats: Stat[] = [];
  alerts: Alert[] = [];

  ngOnInit() {
    this.load();
    interval(10_000).subscribe(() => {
      console.log('refreshing overview');
      this.load();
    });
  }

  private load() {
    this.api.getOverview().subscribe((overview) => {
      this.overview = overview;
      this.api.getAlerts().subscribe((alerts) => {
        this.alerts = alerts;
        this.api.getStats().subscribe((stats) => (this.stats = stats));
      });
    });
  }
}
