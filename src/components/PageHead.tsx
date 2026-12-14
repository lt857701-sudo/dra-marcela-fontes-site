import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';

export interface PageHeadProps {
  readonly title: string;
  readonly description: string;
  readonly schemas?: readonly Record<string, unknown>[];
  readonly robots?: string;
  readonly canonicalPath?: string;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', value);
}

export function PageHead({
  title,
  description,
  schemas,
  robots = 'index, follow',
  canonicalPath,
}: Readonly<PageHeadProps>) {
  const { pathname } = useLocation();
  const schemaSignature = schemas ? JSON.stringify(schemas) : '';

  useEffect(() => {
    document.title = title;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="robots"]', 'name', 'robots', robots);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const rawPath = canonicalPath ?? pathname;
    const normalizedPath =
      rawPath === '/' ? '/' : `${rawPath.replace(/\/+$/, '')}/`;
    const canonicalUrl = `${SITE_CONFIG.siteUrl}${normalizedPath}`;
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [title, description, robots, canonicalPath, pathname]);

  useEffect(() => {
    const existing = document.head.querySelectorAll('script[data-editorial-schema="true"]');
    existing.forEach((node) => node.remove());

    if (!schemas || schemas.length === 0) return;

    const created: HTMLScriptElement[] = schemas.map((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-editorial-schema', 'true');
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
      return script;
    });

    return () => {
      created.forEach((node) => node.remove());
    };
  }, [schemaSignature]);

  return null;
}
