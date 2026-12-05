import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClickSpark from "@/components/ClickSpark";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://aradhyshrestha.github.io/Portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5227FF",
  colorScheme: "dark",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aradhy Shrestha | Full-Stack Web Developer",
    template: "%s | Aradhy Shrestha",
  },
  description:
    "Aradhy Shrestha is a full-stack web developer in India building modern websites, AI applications, and interactive digital experiences with React and Next.js.",
  keywords: [
    "Aradhy Shrestha",
    "Aradhy Shrestha developer",
    "full-stack web developer",
    "React developer",
    "Next.js developer",
    "web developer in India",
    "frontend developer",
    "AI web applications",
  ],
  authors: [{ name: "Aradhy Shrestha", url: siteUrl }],
  creator: "Aradhy Shrestha",
  publisher: "Aradhy Shrestha",
  category: "technology",
  applicationName: "Aradhy Shrestha Portfolio",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: "Aradhy Shrestha | Full-Stack Web Developer",
    description:
      "Modern websites, web applications, AI projects, and interactive digital experiences built by Aradhy Shrestha.",
    siteName: "Aradhy Shrestha Portfolio",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Aradhy Shrestha - Full-Stack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aradhy Shrestha | Full-Stack Web Developer",
    description:
      "Explore web development, AI applications, and creative projects by Aradhy Shrestha.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Aradhy Shrestha",
        url: siteUrl,
        email: "mailto:aradhyshrestha1509@email.com",
        jobTitle: "Full-Stack Web Developer",
        description:
          "Full-stack web developer building modern websites, web applications, and AI-powered digital experiences.",
        address: {
          "@type": "PostalAddress",
          addressCountry: "IN",
        },
        sameAs: [
          "https://github.com/AradhyShrestha",
          "https://www.linkedin.com/in/aradhy-shrestha-2a1343391",
          "https://instagram.com/Aradhysh_18",
        ],
        knowsAbout: [
          "Web Development",
          "React",
          "Next.js",
          "JavaScript",
          "Node.js",
          "MongoDB",
          "Python",
          "Artificial Intelligence",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Aradhy Shrestha Portfolio",
        description:
          "Portfolio of Aradhy Shrestha, a full-stack web developer.",
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: "Aradhy Shrestha | Full-Stack Web Developer",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#person` },
        mainEntity: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
        name: "Web Development Projects by Aradhy Shrestha",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "SoftwareApplication",
              name: "JustChat",
              applicationCategory: "CommunicationApplication",
              url: "https://unrealchat.vercel.app/",
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "SoftwareApplication",
              name: "Insight-Iq AI",
              applicationCategory: "BusinessApplication",
              url: "https://insight-iq-ai.vercel.app/",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "WebApplication",
              name: "Developer Blog",
              url: "https://blog-aradhy.vercel.app/",
            },
          },
          {
            "@type": "ListItem",
            position: 4,
            item: {
              "@type": "WebApplication",
              name: "Linkly URL Shortener",
              url: "https://linkly-vert.vercel.app",
            },
          },
          {
            "@type": "ListItem",
            position: 5,
            item: {
              "@type": "WebApplication",
              name: "Mushed Ecommerce",
              url: "https://mushed.vercel.app/",
            },
          },
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased `}
    >
      <head>
      <meta name="google-site-verification" content="mCgE-74n5-eiRLg7S_Wdx2Ul9-27jKaXLoed8cJmJCU" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ClickSpark
          sparkColor="#ffffff"
          sparkSize={10}
          sparkRadius={15}
          sparkCount={8}
          duration={400}
        >
          {children}
        </ClickSpark>
      </body>
    </html>
  );
}
