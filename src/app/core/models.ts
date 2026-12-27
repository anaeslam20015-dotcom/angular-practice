export interface Overview {
  companyName: string;
  balance: number;
  currency: string;
  updatedAt: string;
}

export interface Stat {
  label: string;
  value: number;
}

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  publishedAt: string;
}

export interface Alert {
  id: number;
  message: string;
}
