import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_TITLE = 'GazaBridge | Connecting Global Volunteers & Mentors with Palestine';
const DEFAULT_DESC = 'GazaBridge connects volunteers worldwide with individuals in Gaza through mentorship, digital courses, and live learning sessions.';

const SITE = 'https://gazabridge.netlify.app';
const DEFAULT_OG_TYPE = 'website';
const DEFAULT_OG_IMAGE = `${SITE}/og-image.png`;
const JSON_LD_ID = 'seo-jsonld';

function setMeta(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', value);
}

// image / type / jsonLd are optional; omitting them keeps the original behavior.
export default function SEO({ title, description, canonicalPath, image, type, jsonLd }) {
  const location = useLocation();

  useEffect(() => {
    // 1. Update Title
    const fullTitle = title ? `${title} | GazaBridge` : DEFAULT_TITLE;
    document.title = fullTitle;

    // 2. Update Description
    const metaDesc = description || DEFAULT_DESC;
    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.name = 'description';
      document.head.appendChild(descTag);
    }
    descTag.setAttribute('content', metaDesc);

    // 3. Update Canonical URL
    const path = canonicalPath || location.pathname;
    const fullUrl = `https://gazabridge.netlify.app${path === '/' ? '' : path}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    // 4. Update OpenGraph Tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', metaDesc);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', fullUrl);

    // 5. Update Twitter Tags
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', fullTitle);

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', metaDesc);

    // 6. Image + type (reset to site defaults when not provided)
    const imgUrl = image ? (image.startsWith('http') ? image : `${SITE}${image}`) : DEFAULT_OG_IMAGE;
    setMeta('meta[property="og:image"]', imgUrl);
    setMeta('meta[property="og:image:secure_url"]', imgUrl);
    setMeta('meta[name="twitter:image"]', imgUrl);
    setMeta('meta[property="og:type"]', type || DEFAULT_OG_TYPE);

    // 7. Structured data (e.g. Article), removed on cleanup
    let ldTag = null;
    if (jsonLd) {
      ldTag = document.createElement('script');
      ldTag.type = 'application/ld+json';
      ldTag.id = JSON_LD_ID;
      ldTag.text = JSON.stringify({ ...jsonLd, mainEntityOfPage: fullUrl });
      document.head.appendChild(ldTag);
    }

    return () => {
      if (ldTag) ldTag.remove();
      setMeta('meta[property="og:type"]', DEFAULT_OG_TYPE);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, canonicalPath, location.pathname, image, type, JSON.stringify(jsonLd)]);

  return null;
}
