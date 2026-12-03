export const SITE_URL = 'https://www.georgegittins.com';
export const DEFAULT_TITLE = 'George Gittins | Data Science Consultant & Systems Engineer';
export const DEFAULT_DESCRIPTION =
  'Personal website of George Gittins, a Data Science Consultant, Systems Engineer, and MSc graduate from TU Delft. Exploring data, systems, and process improvement.';

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
}

export function upsertMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function removeMeta(attr: 'name' | 'property', key: string) {
  const el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (el) {
    el.remove();
  }
}

export function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function removeCanonical() {
  const link = document.head.querySelector('link[rel="canonical"]');
  if (link) {
    link.remove();
  }
}

export function applySeo({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  noindex = false,
}: SeoConfig) {
  document.title = title;
  upsertMeta('name', 'title', title);
  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:type', ogType);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'twitter:title', title);
  upsertMeta('property', 'twitter:description', description);

  if (canonicalPath !== undefined) {
    const normalizedPath =
      canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
    const fullUrl = `${SITE_URL}${normalizedPath}`;
    upsertMeta('property', 'og:url', fullUrl);
    upsertMeta('property', 'twitter:url', fullUrl);
    upsertCanonical(fullUrl);
  } else {
    removeCanonical();
  }

  if (noindex) {
    upsertMeta('name', 'robots', 'noindex, follow');
  } else {
    removeMeta('name', 'robots');
  }
}
