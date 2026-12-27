import { Routes } from '@angular/router';
import { OverviewPage } from './pages/overview/overview.page';
import { NewsPage } from './pages/news/news.page';

export const routes: Routes = [
  { path: '', component: OverviewPage },
  { path: 'news', component: NewsPage },
  { path: '**', redirectTo: '' },
];
