import { APP_CONFIG } from '@/config';
import type { Language } from '@/types/language';

function setMetaTag(selector: string, attribute: 'content' | 'href', value: string) {
  let element = document.querySelector(selector);
  if (element) {
    element.setAttribute(attribute, value);
  }
}

function ensureLinkTag(rel: string, hreflang: string, href: string) {
  const selector = `link[rel="${rel}"][hreflang="${hreflang}"]`;
  let link = document.querySelector(selector);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    link.setAttribute('hreflang', hreflang);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Synchronizes HTML lang/dir attributes, page metadata, OpenGraph locale,
 * and multilingual hreflang alternate tags when the active language or route changes.
 */
export function syncDocumentSeo(params: {
  language: Language;
  title: string;
  description: string;
  pathname: string;
}) {
  const { language, title, description, pathname } = params;
  const dir = language === 'ar' ? 'rtl' : 'ltr';

  document.documentElement.lang = language;
  document.documentElement.dir = dir;
  document.title = title;

  setMetaTag('meta[name="description"]', 'content', description);
  setMetaTag('meta[property="og:title"]', 'content', title);
  setMetaTag('meta[property="og:description"]', 'content', description);
  setMetaTag('meta[property="og:locale"]', 'content', language === 'ar' ? 'ar_AE' : 'en_US');
  setMetaTag('meta[property="og:locale:alternate"]', 'content', language === 'ar' ? 'en_US' : 'ar_AE');
  setMetaTag('meta[name="twitter:title"]', 'content', title);
  setMetaTag('meta[name="twitter:description"]', 'content', description);

  const normalizedPath = pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';
  const base = APP_CONFIG.siteUrl.replace(/\/$/, '');
  const enUrl = `${base}/en${normalizedPath === '/' ? '' : normalizedPath}`;
  const arUrl = `${base}/ar${normalizedPath === '/' ? '' : normalizedPath}`;

  ensureLinkTag('alternate', 'en', enUrl);
  ensureLinkTag('alternate', 'ar', arUrl);
  ensureLinkTag('alternate', 'x-default', enUrl);
}
