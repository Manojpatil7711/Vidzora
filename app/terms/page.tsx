import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms, file rights, browser compatibility and output limitations for Vidzora's image, PDF and video utilities.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true }
};

export default function Terms() {
  return <main className="legal">
    <a href="/">← Vidzora home</a>
    <h1>Terms of Use</h1>
    <p><strong>Last updated: December 26, 2026</strong></p>
    <p>By using Vidzora, you agree to use the website and its tools lawfully and responsibly. If you do not agree with these terms, do not use the service.</p>

    <h2>Rights and permissions</h2>
    <p>Only select, convert, edit or combine files that you own or are authorised to use. You are responsible for respecting copyright, privacy, confidentiality, intellectual-property rights and any rules that apply to the files or the organisation receiving them.</p>

    <h2>Tool behaviour and important limitations</h2>
    <p>Vidzora's tools run in a modern browser and depend on the file, browser support, available device memory and processing resources. Not every codec or file variant is supported. A familiar file extension does not guarantee that the browser can decode the file.</p>
    <ul>
      <li>Image conversion changes the file format but cannot restore detail already lost in the source image. Always check the exported format, dimensions and actual file size.</li>
      <li>The PDF compressor rebuilds pages as JPEG images inside a new PDF. The result may no longer contain selectable or searchable text and may not preserve form fields, links, annotations, bookmarks, accessibility structure or digital signatures. Keep the original PDF.</li>
      <li>PDF merging combines selected files in the order provided. Review page order, orientation, completeness and interactive features after downloading.</li>
      <li>The GIF creator currently limits a selected clip to 12 seconds and 180 frames, with a source-file limit of 500 MB. GIF has no audio and uses a limited colour palette.</li>
      <li>Video metadata depends on what the browser can read. Some codec, bitrate or frame-rate details may not be available for every file.</li>
    </ul>

    <h2>Review your output</h2>
    <p>Vidzora does not guarantee that a file will be accepted by a government portal, employer, school, social platform or other third party. Before submitting or sharing a result, open it and check the content, dimensions, format, file size, page order and readability. Follow the receiving organisation's current instructions. Keep an unchanged copy of important source files.</p>

    <h2>Prohibited use</h2>
    <p>Do not use Vidzora for unlawful activity, copyright infringement, privacy violations, harassment, malware distribution, service disruption or automated high-volume requests. Do not attempt to bypass access controls or process material you are not permitted to use.</p>

    <h2>Third-party services and advertising</h2>
    <p>Vidzora may load hosting, content-delivery and advertising resources supplied by third parties. A sponsored referral link may also appear on the homepage. Those providers and destinations operate under their own terms and privacy policies. Vidzora is not affiliated with the organisations or platforms that receive files created with its tools.</p>

    <h2>Availability and changes</h2>
    <p>Features, supported formats and limits may change as browsers and dependencies change. The website is provided on an “as available” basis to the extent permitted by applicable law.</p>

    <h2>Limitation</h2>
    <p>To the extent permitted by applicable law, Vidzora is not responsible for decisions made using a processed file, third-party service availability or losses caused by relying on an unchecked output. You remain responsible for verifying the result and ensuring that your use is lawful.</p>

    <h2>Contact</h2>
    <p>Questions about these terms can be sent to <a href="mailto:Manojpatil7711@gmail.com">Manojpatil7711@gmail.com</a> or through the <a href="/contact">Contact page</a>.</p>
  </main>;
}
