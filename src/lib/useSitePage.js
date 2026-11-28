import { useEffect, useState } from 'react';
import { API_URL } from './api.js';
import { DEFAULT_PAGES } from './legalDefaults.js';

/**
 * Load one CMS page from /public/site-settings. Falls back to DEFAULT_PAGES.
 * @param {'privacy'|'terms'|'security'|'why'} pageId
 */
export function useSitePage(pageId) {
  const fallback = DEFAULT_PAGES[pageId];
  const [page, setPage] = useState(fallback);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_URL}/public/site-settings`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (cancelled || !json?.pages?.[pageId]) return;
        setPage(json.pages[pageId]);
      })
      .catch(() => {
        /* keep fallback */
      });
    return () => {
      cancelled = true;
    };
  }, [pageId]);

  return page || fallback;
}
