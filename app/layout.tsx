import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://vidzora-pi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Free Online Image, PDF & Creator Tools | Vidzora",
    template: "%s | Vidzora"
  },
  description:
    "Free browser-based tools to compress and resize images, target exact KB sizes, convert and manage PDFs, and create useful video assets. No account required.",
  keywords: [
    "image compressor",
    "image size reducer",
    "image resizer",
    "photo KB reducer",
    "JPG to PDF",
    "compress PDF",
    "merge PDF",
    "video thumbnail maker",
    "video to GIF",
    "Vidzora"
  ],
  alternates: { canonical: siteUrl + "/" },
  openGraph: {
    title: "Free Online Image, PDF & Creator Tools | Vidzora",
    description:
      "Compress and resize images, prepare PDFs, and create video assets with useful browser-based tools.",
    url: siteUrl + "/",
    siteName: "Vidzora",
    type: "website"
  },
  twitter: {
    card: "summary",
    title: "Free Online Image, PDF & Creator Tools | Vidzora",
    description: "Practical free image, PDF and creator utilities."
  },
  robots: { index: true, follow: true },
  verification: { google: "4dCJJ9eYqXHJqOKHlvTEzfBfLo0TO4k1fthx0LYNL2E" }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteUrl + "/#website",
        "url": siteUrl + "/",
        "name": "Vidzora",
        "description": "Free browser-based image, PDF and creator tools."
      },
      {
        "@type": "WebApplication",
        "@id": siteUrl + "/#app",
        "name": "Vidzora",
        "url": siteUrl + "/",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "Web",
        "isAccessibleForFree": true,
        "featureList": [
          "Image compression and exact file sizing",
          "Image resizing, cropping and conversion",
          "PDF conversion, compression and merging",
          "Video frame and thumbnail creation",
          "Short video to GIF creation",
          "No account required"
        ]
      }
    ]
  };

  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-9655050547873870" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9655050547873870" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
