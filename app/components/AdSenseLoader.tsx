"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const PUBLISHER_ID = "ca-pub-9655050547873870";

export default function AdSenseLoader() {
  const pathname = usePathname() || "/";
  const isPublisherContentPage =
    pathname === "/" ||
    pathname === "/tools" ||
    pathname.startsWith("/tools/") ||
    pathname === "/guides" ||
    pathname.startsWith("/guides/");

  if (!isPublisherContentPage) return null;

  return (
    <Script
      id="vidzora-adsense"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUBLISHER_ID}`}
      crossOrigin="anonymous"
    />
  );
}
