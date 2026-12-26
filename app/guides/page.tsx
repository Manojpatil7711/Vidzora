import Link from "next/link";
import { guides } from "../../lib/guides";

export const metadata = {
  title: "Practical Guides for Image, PDF and Video Tasks",
  description: "Step-by-step, tool-specific guidance for choosing image formats, preparing PDFs, extracting video frames and creating smaller GIFs.",
  alternates: { canonical: "/guides" },
  robots: { index: true, follow: true }
};

export default function GuidesIndex() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Vidzora Practical Guides",
    description: "Original how-to guides for image, PDF and video workflows.",
    url: "https://vidzora-pi.vercel.app/guides",
    hasPart: guides.map((guide) => ({
      "@type": "Article",
      headline: guide.title,
      url: "https://vidzora-pi.vercel.app/guides/" + guide.slug,
      description: guide.description
    }))
  };

  return <main className="toolsShell">
    <header className="nav">
      <Link className="brand" href="/">vidzora<span>®</span></Link>
      <nav><Link href="/">Home</Link><Link href="/tools">All tools</Link><a className="toolsNavActive" href="#guides">Guides</a></nav>
    </header>
    <section className="toolsHero categoryHero">
      <div className="eyebrow">THE VIDZORA FIELD GUIDE</div>
      <h1>Clear instructions.<br/><em>Better file decisions.</em></h1>
      <p>Practical explanations for image formats, PDF workflows and video creator tasks. Each guide describes real tool limits, trade-offs and checks to make before using an output.</p>
      <div className="breadcrumb"><Link href="/">Home</Link><span> / </span><span>Guides</span></div>
    </section>
    <section id="guides" className="toolsGrid homeToolGrid">
      {guides.map((guide) => <Link className="toolCard" href={"/guides/" + guide.slug} key={guide.slug}>
        <div className="toolCardTop"><span className="toolTag">{guide.category}</span><span className="toolTag">{guide.readTime}</span></div>
        <div><h2>{guide.title}</h2><p>{guide.description}</p></div>
        <b>Read guide <span>↗</span></b>
      </Link>)}
    </section>
    <section className="toolsInfo">
      <div className="eyebrow">HOW TO USE THESE GUIDES</div>
      <h2>Check the destination before you process a file</h2>
      <p>File-size limits, accepted formats, dimensions and document requirements are set by the website or organisation receiving your file. The guides explain technical trade-offs; they do not replace the receiving organisation's instructions.</p>
      <p>Vidzora tools are browser-first. Keep original files, review downloaded results and avoid using a flattened or compressed copy when selectable text, interactive fields, digital signatures or other document features must remain intact.</p>
      <p><Link className="textLink" href="/tools">Browse all 13 tools →</Link></p>
    </section>
    <footer><span>© {new Date().getFullYear()} Vidzora</span><span><Link href="/about">About</Link> · <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span></footer>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
  </main>;
}
