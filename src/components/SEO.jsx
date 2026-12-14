import { Helmet } from "react-helmet-async";

const SITE_URL = (import.meta.env.VITE_SITE_URL || "").replace(/\/$/, "");

// Sets the title, description, canonical URL and Open Graph tags for each page
export default function SEO({ title, description, path = "/" }) {
  const fullTitle = title ? `${title} | OwnThink` : "OwnThink | Digital Marketing Agency in Indore, India";
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}/og-image.png`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="OwnThink" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}