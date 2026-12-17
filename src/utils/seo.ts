export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
  image?: string;
  breadcrumbName?: string;
}

const BASE_URL = 'https://aurumdining.vercel.app';

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyPageSeo({
  title,
  description,
  path,
  image = '/media/landingpic.png',
  breadcrumbName,
}: PageSeoConfig) {
  const canonicalUrl = `${BASE_URL}${path === '/' ? '/' : path}`;
  const absoluteImage = image.startsWith('http') ? image : `${BASE_URL}${image}`;

  document.title = title;

  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', absoluteImage);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  // Dynamic BreadcrumbList JSON-LD
  const scriptId = 'dynamic-breadcrumb-schema';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const itemListElement = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${BASE_URL}/`,
    },
  ];

  if (breadcrumbName && path !== '/') {
    itemListElement.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Outlets',
      item: `${BASE_URL}/#ambience`,
    });
    itemListElement.push({
      '@type': 'ListItem',
      position: 3,
      name: breadcrumbName,
      item: canonicalUrl,
    });
  }

  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  });
}
