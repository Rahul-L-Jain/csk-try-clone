import { Component, OnInit, inject, DestroyRef, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap, of } from 'rxjs';

type SourceNewsItem = {
  news_id: string;
  news_title: string;
  created_on: string;
  news_provider_name: string;
  news_provider_pic: string;
  short_desc: string;
};

/**
 * Component responsible for displaying the details of a specific news article.
 * 
 * It extracts the article ID from the route parameters, fetches the corresponding
 * data from the backend service, and manages the UI state (loading, error, and article content)
 * using Angular Signals for efficient reactivity.
 */
@Component({
  selector: 'app-news-details',
  standalone: true,
  imports: [],
  templateUrl: './news-details.html',
  styleUrl: './news-details.css'
})
export class NewsDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  article = signal<SourceNewsItem | undefined>(undefined);
  loading = signal(true);
  error = signal('');
  private currentId: string | null = null;

  ngOnInit(): void {
    this.route.paramMap.pipe(
      takeUntilDestroyed(this.destroyRef),
      switchMap((params) => {
        const id = params.get('id');
        this.currentId = id;
        this.loading.set(true);
        this.error.set('');
        this.article.set(undefined);

        if (!id) {
          this.error.set('Article not found.');
          this.loading.set(false);
          return of([]);
        }

        return this.http.get<SourceNewsItem[]>('/assets/getNewsHomeListWithProviderByLatestHandler.json');
      })
    ).subscribe({
      next: (data) => {
        if (data && this.currentId) {
          const found = data.find((item) => item.news_id === this.currentId);
          if (!found) {
            this.error.set('Article not found.');
          } else {
            this.article.set(found);
          }
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('NewsDetails: Fetch error:', err);
        this.error.set('Failed to load article.');
        this.loading.set(false);
      },
    });
  }
}
