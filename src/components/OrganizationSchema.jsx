
import Head from "next/head";

export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",

    "@id": "https://www.smbmultiservices.com/#organization",

    name: "SM&B Multi Services Ltd",
    alternateName: "SM&B",

    url: "https://www.smbmultiservices.com",

    logo: {
      "@type": "ImageObject",
      url: "https://www.smbmultiservices.com/smbassets/logo.png",
    },

    description:
      "SM&B Multi Services Ltd is a Nigerian company providing building construction, engineering, property development and integrated business solutions.",

    foundingDate: "2009",

    telephone: "+2348033771734",
    email: "mustg54@gmail.com",

    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Plot 404A, Abubakar Gumi Road, No. 140, Diamond Street, Mab Global Estate, Gwarinpa",
      addressLocality: "Abuja",
      addressCountry: "NG",
    },

    areaServed: {
      "@type": "Country",
      name: "Nigeria",
    },

    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+2348033771734",
      email: "mustg54@gmail.com",
      contactType: "customer service",
      areaServed: "NG",
      availableLanguage: ["English"],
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
