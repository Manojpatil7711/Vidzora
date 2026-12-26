import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "../../../lib/guides";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: "/guides/" + guide.slug },
    openGraph: { title: guide.title + " | Vidzora", description: guide.description, url: "/guides/" + guide.slug, siteName: "Vidzora", type: "article" },
    twitter: { card: "summary", title: guide.title + " | Vidzora", description: guide.description },
    robots: { index: true, follow: true }
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();

  const canonical = "https://vidzora-pi.vercel.app/guides/" + guide.slug;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.updatedAt,
        dateModified: guide.updatedAt,
        articleSection: guide.category,
        mainEntityOfPage: canonical,
        author: { "@type": "Organization", name: "Vidzora" },
        publisher: { "@type": "Organization", name: "Vidzora" }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://vidzora-pi.vercel.app/" },
          { "@type": "ListItem", position: 2, name: "Guides", item: "https://vidzora-pi.vercel.app/guides" },
          { "@type": "ListItem", position: 3, name: guide.title, item: canonical }
        ]
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer }
        }))
      }
    ]
  };

  return <main className="toolsShell toolPageShell">
    <header className="nav">
      <Link className="brand" href="/">vidzora<span>®</span></Link>
      <nav><Link href="/">Home</Link><Link href="/tools">All tools</Link><Link href="/guides">Guides</Link></nav>
    </header>
    <section className="toolsHero categoryHero">
      <div className="eyebrow">VIDZORA FIELD GUIDE · {guide.category.toUpperCase()} · {guide.readTime.toUpperCase()}</div>
      <h1>{guide.title}</h1>
      <p>{guide.description}</p>
      <div className="breadcrumb"><Link href="/">Home</Link><span> / </span><Link href="/guides">Guides</Link><span> / </span><span>{guide.category}</span></div>
    </section>
    <section className="section toolGuide">
      <div>
        <div className="eyebrow">PRACTICAL EXPLANATION</div>
        <h2>What to know before you start</h2>
        <p className="guideLead">{guide.intro}</p>
        <p className="privacyNote">Updated {guide.updatedAt}. Keep an untouched copy of important source files and follow the destination's current requirements.</p>
      </div>
      <div>
        {guide.sections.map((section) => <article key={section.heading}>
          <h3>{section.heading}</h3>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
        </article>)}
      </div>
    </section>
    <section className="section faq toolFaq">
      <div><div className="eyebrow">HELP & ANSWERS</div><h2>Frequently asked questions</h2></div>
      <div>{guide.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
    <section className="toolsInfo">
      <div className="eyebrow">RELATED VIDZORA TOOLS</div>
      <h2>Continue with a practical tool</h2>
      <div className="relatedTool">
        {guide.relatedTools.map((tool) => <Link href={tool.href} key={tool.href}><strong>{tool.label}</strong><b>↗</b></Link>)}
      </div>
      <p><Link className="textLink" href="/guides">Back to all guides →</Link></p>
    </section>
    <footer><span>© {new Date().getFullYear()} Vidzora</span><span><Link href="/about">About</Link> · <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span></footer>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
  </main>;
}
