import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

/** Static index.html tags are the no-JS fallback; drop them once Helmet owns the head. */
const STATIC_SELECTORS = [
  'meta[name="description"]',
  'meta[property^="og:"]',
  'meta[name^="twitter:"]',
  'link[rel="canonical"]',
];

function removeStaticDuplicates() {
  STATIC_SELECTORS.forEach((selector) => {
    document.head.querySelectorAll(selector).forEach((el) => {
      if (!el.hasAttribute("data-rh")) el.remove();
    });
  });
}

export const SITE_URL = "https://shop.loomicrafts.com";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article" | "product";
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

/** Per-route head metadata (title, description, canonical, Open Graph, JSON-LD). */
export const Seo = ({
  title,
  description,
  path,
  image,
  type = "website",
  jsonLd,
  noindex,
}: SeoProps) => {
  const url = `${SITE_URL}${path}`;
  const ogImage = image ?? `${SITE_URL}/og-image.jpg`;

  useEffect(() => {
    removeStaticDuplicates();
  }, [title, description, url, ogImage]);


  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
};

export default Seo;
