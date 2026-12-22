import type { Metadata } from "next";
export const site = "https://hiresrinivas.com";
export function pageMeta(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = site + path;
  const image = {
    url: site + "/hero.png",
    alt: "Srinivas Viswanathan’s TypeScript and Playwright portfolio",
  };
  return {
    title,
    description,
    metadataBase: new URL(site),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      images: [image],
      locale: "en_CA",
      siteName: "Srinivas Viswanathan",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
export const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site + "/",
  mainEntity: {
    "@type": "Person",
    "@id": site + "/#srinivas",
    name: "Srinivas Viswanathan",
    url: site + "/",
    jobTitle: "Quality Engineering Architect",
    description:
      "Senior SDET with 10+ years in software quality engineering, open to remote roles in Canada and the US.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Fredericton",
      addressRegion: "NB",
      addressCountry: "CA",
    },
    sameAs: ["https://www.linkedin.com/in/srinivas-viswanathan/"],
    knowsAbout: [
      "Test automation architecture",
      "Code review",
      "Playwright",
      "TypeScript",
      "UI automation",
      "API testing",
      "CI debugging",
      "AI chatbot evaluation",
    ],
    alumniOf: ["Centennial College", "Thiagarajar College of Engineering"].map(
      (name) => ({ "@type": "CollegeOrUniversity", name }),
    ),
  },
};
