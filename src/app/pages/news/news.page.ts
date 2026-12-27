import { Component, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ApiService } from '../../core/api.service';
import { NewsItem, Overview } from '../../core/models';

// Starter version: this page loads the overview again, even though the
// Overview page already loaded it. The two pages do not share data.
@Component({
  selector: 'app-news-page',
  imports: [CurrencyPipe],
  templateUrl: './news.page.html',
})
export class NewsPage implements OnInit {
  private api = inject(ApiService);

  overview?: Overview;
  news: NewsItem[] = [];

  ngOnInit() {
    this.api.getOverview().subscribe((o) => (this.overview = o));
    this.api.getNews().subscribe((n) => (this.news = n));
  }
}
