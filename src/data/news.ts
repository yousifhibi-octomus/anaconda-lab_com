export interface NewsItem {
  id: number | string;
  title: string;
  category: string;
  year: string;
  thumb: string;
  desc: string;
  content?: string;
}

export const newsData: NewsItem[] = [];
