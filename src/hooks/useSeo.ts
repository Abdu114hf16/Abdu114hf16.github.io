import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { SITE } from '../data/site';

/**
 * Per-route <head>: title, description, canonical and the share cards.
 *
 * scripts/prerender.mjs writes the same values into the HTML that ships, so a
 * crawler and a first paint agree; this hook exists for client-side
 * navigation, where no new document is ever fetched. Both read the strings
 * from src/data, which is what stops the two from drifting apart.
 *
 * `title` is the complete document title, not a fragment.
 */
export function useSeo(title: string, description: string) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;

    // Trailing slash: GitHub Pages serves these routes as directory indexes and
    // 301s /cv to /cv/, so the slash form is the one that answers 200.
    const path = pathname === '/' ? '/' : `${pathname.replace(/\/$/, '')}/`;
    const url = `${SITE.origin}${path}`;

    const set = (selector: string, attr: 'content' | 'href', value: string) => {
      const el = document.head.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    set('link[rel="canonical"]', 'href', url);
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', url);
    set('meta[name="twitter:title"]', 'content', title);
    set('meta[name="twitter:description"]', 'content', description);
  }, [title, description, pathname]);
}
