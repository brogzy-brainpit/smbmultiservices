import Head from "next/head";

export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SM&B Multi Services Ltd",
    alternateName: "SM&B",
    url: "https://www.smbmultiservices.com",
    logo: "https://www.smbmultiservices.com/images/logo.png",
    description:
      "SM&B Multi Services Ltd is a Nigerian company providing building construction, engineering, property development and integrated business solutions.",
    foundingDate: "2009",
    areaServed: {
      "@type": "Country",
      name: "Nigeria",
    },
    knowsAbout: [
      "Building Construction",
      "Civil Engineering",
      "Property Development",
      "Building Maintenance",
      "Procurement",
      "Facility Management",
    ],
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
    </Head>
  );
}