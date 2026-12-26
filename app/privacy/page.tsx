import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Vidzora handles local image, PDF and video processing, technical logs and advertising technologies.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true }
};

export default function Privacy() {
  return <main className="legal">
    <a href="/">← Vidzora home</a>
    <h1>Privacy Policy</h1>
    <p><strong>Last updated: December 26, 2026</strong></p>
    <p>Vidzora provides browser-based image, PDF and video utilities. The current tools are designed to process the selected file in your browser. This policy explains the information involved when you visit the site and use those tools.</p>

    <h2>Files you select</h2>
    <p>The current image, PDF and video workflows use browser features such as local file access, canvas rendering and browser-based document or media libraries. The source file is processed on your device and is not intentionally uploaded to Vidzora's application server by these tool workflows. Your browser may still request page code, fonts, scripts or processing libraries from hosting and content-delivery providers. Browser extensions, device software and network infrastructure outside Vidzora operate under their own policies.</p>
    <p>Do not use a shared or untrusted device for confidential files. Keep your original file and review the downloaded result before relying on it.</p>

    <h2>Information collected by hosting and security systems</h2>
    <p>Vidzora is hosted by a third-party hosting provider. The provider's infrastructure may process ordinary technical information such as IP address, request time, browser and device details, requested URLs and error logs to deliver, secure and troubleshoot the website. Retention and handling of these records are governed in part by the provider's policies.</p>

    <h2>Advertising</h2>
    <p>Vidzora uses Google AdSense to provide advertising. Google and its advertising partners may use cookies, device identifiers or similar technologies to deliver, measure and personalise ads, subject to your region, account settings and applicable consent requirements. Learn more in <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google's advertising technologies policy</a> and manage available preferences through <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">My Ad Center</a>.</p>
    <p>A clearly labelled sponsored referral link to HilltopAds may appear on the Vidzora homepage. If you follow that link, you leave Vidzora and the destination site applies its own privacy policy and technologies. Vidzora does not control third-party websites.</p>

    <h2>Accounts and personal information</h2>
    <p>Vidzora does not require an account to use the listed tools and does not provide a personal file library or download history. Do not enter passwords, payment details, identity numbers or other sensitive personal information into a file or form unless the tool explicitly requires it and you understand the destination.</p>

    <h2>Children</h2>
    <p>Vidzora is a general-purpose utility website and is not designed to collect personal information from children. Do not submit children's sensitive information or private media.</p>

    <h2>Your choices</h2>
    <p>You can choose not to select a file and can stop using the website at any time. You can manage or clear cookies through your browser and review Google's available advertising privacy settings. Blocking scripts or cookies may affect some website or advertising functions.</p>

    <h2>Changes to this policy</h2>
    <p>This policy may change when the tools, hosting arrangements or advertising technologies change. The latest version and update date will be published on this page.</p>

    <h2>Contact</h2>
    <p>For privacy questions, contact <a href="mailto:Manojpatil7711@gmail.com">Manojpatil7711@gmail.com</a> or visit the <a href="/contact">Contact page</a>.</p>
  </main>;
}
