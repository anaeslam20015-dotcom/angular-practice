import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { interval } from 'rxjs';
import { DashboardStore } from '../../core/DashboardStore';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-overview-page',
  imports: [CurrencyPipe],
  templateUrl: './overview.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewPage implements OnInit {
  api = inject(DashboardStore);

  destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.api.load();
    interval(10_000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.api.refresh();
      });
  }
}
