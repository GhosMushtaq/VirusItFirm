import { useEffect } from 'react';
import { companyInfo } from '../data/companyData';

/**
 * Controller hook for dynamic per-route SEO metadata updates.
 * Updates document title, meta description, Open Graph tags, and canonical URL.
 */
export function useSeoController({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${companyInfo.fullName}`
      : `${companyInfo.fullName} | ${companyInfo.tagline}`;
    const metaDesc = description || companyInfo.shortBio;
    const canonicalUrl = `${companyInfo.websiteUrl}${path === '/' ? '' : path}`;

    document.title = fullTitle;

    const updateMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          el.setAttribute('property', selector.match(/property="([^"]+)"/)[1]);
        } else {
          el.setAttribute('name', selector.match(/name="([^"]+)"/)[1]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    updateMeta('meta[name="description"]', 'content', metaDesc);
    updateMeta('meta[property="og:title"]', 'content', fullTitle);
    updateMeta('meta[property="og:description"]', 'content', metaDesc);
    updateMeta('meta[property="og:url"]', 'content', canonicalUrl);
    updateMeta('meta[name="twitter:title"]', 'content', fullTitle);
    updateMeta('meta[name="twitter:description"]', 'content', metaDesc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', canonicalUrl);
    }
  }, [title, description, path]);
}
