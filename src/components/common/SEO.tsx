import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  type?: 'website' | 'article' | 'event';
  schema?: Record<string, unknown>;
}

const SITE_NAME = 'Pharmac South';
const BASE_URL = 'https://pharmacsouth.com';

export const SEO: React.FC<SEOProps> = ({
  title,
  description = "Pharmac South — South India's Premier Pharmaceutical, Nutraceutical & Contract Manufacturing Exhibition & Conference at Chennai Trade Centre.",
  keywords = 'Pharmac South, pharmaceutical exhibition Chennai, nutraceutical expo South India, CDMO exhibition, IDMA (TNPKSB), Orbit Exhibitions',
  canonical,
  type = 'website',
  schema,
}) => {
  useEffect(() => {
    const fullTitle = title.includes('Pharmac South') ? title : `${title} | ${SITE_NAME}`;
    document.title = fullTitle;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('name', 'keywords', keywords);

    const url = canonical || (typeof window !== 'undefined' ? window.location.href : BASE_URL);
    let link = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);

    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', type);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);

    if (schema) {
      let script = document.getElementById('pharmac-structured-data') as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = 'pharmac-structured-data';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(schema);
    }
  }, [title, description, keywords, canonical, type, schema]);

  return null;
};
