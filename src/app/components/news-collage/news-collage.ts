import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

type NewsItem = {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
};

type SourceNewsItem = {
  news_title: string;
  news_id: string;
  news_provider_name: string;
  created_on: string;
  news_provider_pic: string;
  mobile_view_image_url: string;
};

@Component({
  selector: 'app-news-collage',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './news-collage.html',
  styleUrl: './news-collage.css',
})
export class NewsCollage implements OnInit {
  private readonly http = inject(HttpClient);

  news: NewsItem[] = [];
  loading = true;
  error = '';

  ngOnInit(): void {
    this.http.get<SourceNewsItem[]>('/assets/getNewsHomeListWithProviderByLatestHandler.json').subscribe({
      next: (items) => {
        this.news = items.slice(0, 8).map((item) => ({
          id: item.news_id,
          title: item.news_title,
          category: item.news_provider_name || 'CSK Official',
          date: item.created_on,
          image: this.resolveImage(item)
        }));
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load news right now.';
        this.loading = false;
      }
    });
  }

  private resolveImage(item: SourceNewsItem): string {
    if (item.news_provider_pic) {
      return item.news_provider_pic;
    }

    if (item.mobile_view_image_url) {
      return `https://gallery.chennaisuperkings.com${item.mobile_view_image_url}`;
    }

    return 'https://picsum.photos/seed/csk-fallback/800/500';
  }
}
