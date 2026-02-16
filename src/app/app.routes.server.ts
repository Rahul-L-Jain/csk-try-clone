import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'news/:id',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];

/**
 * This file configures the server-side rendering (SSR) and prerendering (SSG) behavior for the application's routes.
 * - 'news/:id' is configured for Server-Side Rendering (SSR) to handle dynamic content on each request.
 * - All other routes ('**') are configured for Prerendering (SSG) to be generated as static files at build time.
 */
