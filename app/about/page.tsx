import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About & Our Tools",
  description: "Meet Vidzora: a focused collection of browser-first tools for image compression, PDF conversion and practical video tasks.",
  alternates: { canonical: "/about" },
  robots: { index: true, follow: true }
};

const capabilities = [
  { number: "01", title: "Image tools", description: "Compress images to a target size, resize, crop and convert common image formats.", icon: "▧" },
  { number: "02", title: "PDF tools", description: "Turn JPG images into PDFs, convert PDF pages to JPG, compress files and merge documents.", icon: "▤" },
  { number: "03", title: "Video tools", description: "Extract frames, create thumbnails, inspect video metadata and make GIFs.", icon: "▷" }
];

export default function About() {
  return (
    <main className="aboutPage">
      <section className="aboutHero">
        <div className="aboutHeroInner">
          <div className="aboutEyebrow"><span /> THE THINKING BEHIND VIDZORA</div>
          <h1>Less file friction.<br /><em>More room to create.</em></h1>
          <p className="aboutLead">Vidzora brings everyday image, PDF and video tasks into one clear workspace—so you can get the job done without navigating a maze of complicated software.</p>
          <div className="aboutHeroActions">
            <Link className="aboutPrimary" href="/tools">Explore the tools <span>↗</span></Link>
            <span className="aboutNote">13 focused tools · No account required</span>
          </div>
        </div>
        <div className="aboutVisual" aria-label="Vidzora workspace preview">
          <div className="aboutVisualTop"><span className="aboutVisualMark">V.</span><span>YOUR CREATIVE WORKSPACE</span><span className="aboutVisualLive">READY TO USE</span></div>
          <div className="aboutVisualTitle">One workspace.<br /><em>Everyday file tasks.</em></div>
          <div className="aboutVisualTiles">
            <div><b>▧</b><strong>IMAGE</strong><small>Compress · Resize · Convert</small></div>
            <div><b>▤</b><strong>PDF</strong><small>Create · Convert · Merge</small></div>
            <div><b>▷</b><strong>VIDEO</strong><small>Frames · Details · GIF</small></div>
          </div>
          <div className="aboutVisualFoot"><span>01 / SIMPLE WORKFLOW</span><span>DESIGNED TO STAY CLEAR</span></div>
        </div>
      </section>

      <section className="aboutIntro">
        <div className="aboutSectionLabel">OUR APPROACH</div>
        <div><h2>Useful by design.<br /><em>Clear by default.</em></h2><p>We believe a utility should explain itself. Each Vidzora tool is organised around a straightforward workflow: choose a file, adjust the options that matter, then process and download the result. No unnecessary complexity between you and the task.</p></div>
      </section>

      <section className="aboutCapabilities">
        <div className="aboutSectionHeading"><div><div className="aboutSectionLabel">WHAT YOU CAN DO</div><h2>Three focused toolkits</h2></div><span>13 TOOLS · 3 CATEGORIES</span></div>
        <div className="aboutCapabilityGrid">
          {capabilities.map((item) => <article className="aboutCapability" key={item.number}><div className="aboutCapabilityTop"><span>{item.number}</span><b>{item.icon}</b></div><h3>{item.title}</h3><p>{item.description}</p></article>)}
        </div>
      </section>

      <section className="aboutPrinciples">
        <div className="aboutPrincipleIntro"><div className="aboutSectionLabel">BUILT AROUND TRUST</div><h2>Simple tools.<br /><em>Honest expectations.</em></h2></div>
        <div className="aboutPrincipleList">
          <article><span>01</span><div><h3>Understand the workflow</h3><p>Every tool should make its upload, settings and output steps easy to recognise.</p></div></article>
          <article><span>02</span><div><h3>Be clear about processing</h3><p>Some tools process files in your browser. If a feature needs a processing service, its workflow should make that clear. Availability can depend on your file and browser.</p></div></article>
          <article><span>03</span><div><h3>Use files responsibly</h3><p>Only process files you own or have permission to use. Respect copyright, privacy and applicable platform rules.</p></div></article>
        </div>
      </section>

      <section className="aboutClosing">
        <div><div className="aboutSectionLabel">NEED A HAND?</div><h2>Good tools should come<br />with clear support.</h2><p>Found something confusing or not working as expected? Send us the details and help us make Vidzora better.</p></div>
        <Link href="/contact" className="aboutPrimary">Get in touch <span>↗</span></Link>
      </section>

      <nav className="aboutLegalLinks" aria-label="Related policies"><Link href="/">Home</Link><Link href="/tools">All tools</Link><Link href="/guides">Practical guides</Link><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of use</Link><Link href="/contact">Contact</Link></nav>
    </main>
  );
}
