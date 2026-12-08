import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Vidzora | We're Here to Help",
  description: "Reach the Vidzora team for tool support, feedback, privacy questions, accessibility issues or copyright concerns.",
  alternates: { canonical: "/contact" },
  robots: { index: true, follow: true }
};

const topics = [
  { number: "01", title: "Technical support", description: "A tool is not working, a file will not process, or a download is missing." },
  { number: "02", title: "Feedback & ideas", description: "Share a suggestion that could make a tool clearer or more useful." },
  { number: "03", title: "Privacy & accessibility", description: "Ask about privacy, accessibility or how a feature handles files." },
  { number: "04", title: "Content concerns", description: "Report a copyright, ownership or other content-related concern." }
];

export default function Contact() {
  return (
    <main className="contactPage">
      <section className="contactHero">
        <div className="contactHeroInner">
          <div className="aboutEyebrow"><span /> VIDZORA SUPPORT</div>
          <h1>Let's make things<br /><em>work better.</em></h1>
          <p>Questions, feedback or something not working? Tell us what happened. We read every message and use your feedback to improve the experience.</p>
          <div className="contactHeroMeta"><span>SUPPORT & FEEDBACK</span><i /> <span>ONE DIRECT EMAIL</span></div>
        </div>
        <div className="contactHeroAside"><div className="contactOrbit">V.</div><span>WE’RE LISTENING</span><strong>A clearer experience<br />starts with a conversation.</strong></div>
      </section>

      <section className="contactMain">
        <div className="contactWays">
          <div className="aboutSectionLabel">HOW CAN WE HELP?</div>
          <h2>Choose a topic.<br /><em>We’ll take it from there.</em></h2>
          <div className="contactTopicGrid">
            {topics.map((topic) => <article key={topic.number}><span>{topic.number}</span><div><h3>{topic.title}</h3><p>{topic.description}</p></div></article>)}
          </div>
        </div>
        <aside className="contactCard">
          <div className="contactCardTop"><span>DIRECT CONTACT</span><b>↗</b></div>
          <div className="contactMailIcon">✉</div>
          <h2>Send us a message</h2>
          <p>For the fastest route, email us directly. Include the details below so we can understand your request.</p>
          <a className="contactEmail" href="mailto:Manojpatil7711@gmail.com">Manojpatil7711@gmail.com</a>
          <a className="contactSend" href="mailto:Manojpatil7711@gmail.com?subject=Vidzora%20Support%20Request">Email Vidzora <span>↗</span></a>
          <small>We do not ask you to email passwords, private download links or sensitive personal information.</small>
        </aside>
      </section>

      <section className="contactChecklist">
        <div><div className="aboutSectionLabel">HELP US HELP YOU</div><h2>A few details make<br /><em>support much easier.</em></h2></div>
        <div className="contactChecklistItems"><p><b>For a technical issue, include:</b></p><ul><li>The exact Vidzora tool page URL</li><li>Your browser and device type</li><li>The error message or what happened</li><li>The file type and approximate file size (if relevant)</li></ul><p className="contactPrivacyNote">Please do not attach private files unless you have the right to share them. For content concerns involving another service, include the relevant public page URL and a clear explanation.</p></div>
      </section>

      <section className="contactFooterCta"><div><span>BEFORE YOU WRITE</span><p>You may also find the answer in our <Link href="/privacy">Privacy Policy</Link> or <Link href="/terms">Terms of Use</Link>.</p></div><Link href="/about" className="contactBackLink">Learn more about Vidzora ↗</Link></section>
    </main>
  );
}
