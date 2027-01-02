import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { DashboardStore } from '../../core/DashboardStore';

@Component({
  selector: 'app-news-page',
  imports: [CurrencyPipe],
  templateUrl: './news.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsPage implements OnInit {
  api = inject(DashboardStore);

  ngOnInit() {
    this.api.load();
  }
}
