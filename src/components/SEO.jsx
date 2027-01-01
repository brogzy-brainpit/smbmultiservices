
import Head from "next/head";

const SITE_URL = "https://www.smbmultiservices.com";

export default function SEO({
  title = "SM&B Multi Services Ltd | Construction & Engineering Company in Nigeria",
  description = "SM&B Multi Services Ltd delivers building construction, engineering, property development and integrated business solutions in Nigeria.",
  canonical = "/",
  image = "/smbassets/landingSEO.png",
  keywords = "SM&B Multi Services, construction company in Nigeria, building construction Abuja, civil engineering Nigeria, property development Abuja, engineering services Nigeria",
}) {
  const canonicalUrl = `${SITE_URL}${canonical}`;

  const imageUrl = image.startsWith("http")
    ? image
    : `${SITE_URL}${image}`;

  return (
    <Head>
      <title key="title">{title}</title>

      <meta
        key="description"
        name="description"
        content={description}
      />

      <meta
        key="keywords"
        name="keywords"
        content={keywords}
      />

      <meta
        key="robots"
        name="robots"
        content="index, follow, max-image-preview:large"
      />

      <link
        key="canonical"
        rel="canonical"
        href={canonicalUrl}
      />

      {/* Open Graph */}
      <meta
        key="og:type"
        property="og:type"
        content="website"
      />

      <meta
        key="og:site_name"
        property="og:site_name"
        content="SM&B Multi Services Ltd"
      />

      <meta
        key="og:title"
        property="og:title"
        content={title}
      />

      <meta
        key="og:description"
        property="og:description"
        content={description}
      />

      <meta
        key="og:url"
        property="og:url"
        content={canonicalUrl}
      />

      <meta
        key="og:image"
        property="og:image"
        content={imageUrl}
      />

      <meta
        key="og:image:alt"
        property="og:image:alt"
        content="SM&B Multi Services Ltd — Construction and Engineering"
      />

      {/* Twitter / X */}
      <meta
        key="twitter:card"
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        key="twitter:title"
        name="twitter:title"
        content={title}
      />

      <meta
        key="twitter:description"
        name="twitter:description"
        content={description}
      />

      <meta
        key="twitter:image"
        name="twitter:image"
        content={imageUrl}
      />

      <meta
        key="theme-color"
        name="theme-color"
        content="#ffffff"
      />
    </Head>
  );
}
