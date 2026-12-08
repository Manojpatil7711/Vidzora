import Link from "next/link";

const tools = [
  ["image-compressor", "Image Compressor", "Compress JPG, PNG and WebP", "🗜️"],
  ["image-size-reducer", "Image Size Reducer", "Target an exact KB or MB size", "📉"],
  ["image-resizer", "Image Resizer", "Set exact image dimensions and banner sizes", "↔️"],
  ["image-converter", "Image Format Converter", "Convert JPG, PNG and WebP", "🔄"],
  ["image-cropper", "Image Cropper", "Crop images for forms and designs", "✂️"],
  ["jpg-to-pdf", "JPG to PDF", "Turn images into PDF documents", "📄"],
  ["pdf-to-jpg", "PDF to JPG", "Convert PDF pages to images", "🖼️"],
  ["compress-pdf", "Compress PDF", "Reduce supported PDF file size", "📦"],
  ["merge-pdf", "Merge PDF", "Combine PDFs into one document", "🔗"],
  ["video-frame-extractor", "Video Frame Extractor", "Extract a still frame from a video file", "🎞️"],
  ["video-thumbnail-extractor", "Video Thumbnail Maker", "Create a video thumbnail locally", "🖼️"],
  ["video-metadata", "Video Metadata Viewer", "Inspect local video file details", "ℹ️"],
  ["video-gif-creator", "Video to GIF Creator", "Create short animated GIFs locally", "✨"]
] as const;

export const metadata = {
  title: "Free Online Image, PDF & Creator Tools",
  description: "Practical browser-based tools for image compression, exact KB sizing, resizing, image conversion, PDF conversion and management, and essential video creator tasks.",
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "Free Online Image, PDF & Creator Tools | Vidzora",
    description: "Compress and resize images, prepare PDFs, and create video assets with useful browser-based tools.",
    url: "/tools",
    siteName: "Vidzora",
    type: "website"
  },
  twitter: {
    card: "summary",
    title: "Free Online Image, PDF & Creator Tools | Vidzora",
    description: "Free browser-based image, PDF and creator utilities from Vidzora."
  },
  robots: { index: true, follow: true }
};

export default function Tools() {
  return (
    <main className="toolsShell">
      <header className="nav">
        <Link className="brand" href="/">Vidzora<span>•</span></Link>
        <nav><Link href="/">Home</Link><a className="toolsNavActive" href="#tools">Core Tools</a></nav>
      </header>

      <section className="toolsHero">
        <div className="eyebrow">VIDZORA • CORE TOOLS</div>
        <h1>Essential tools.<br /><em>Fast, private, simple.</em></h1>
        <p>Choose a practical utility for images, PDFs or creator workflows. Each tool opens its own workspace with clear controls and file-handling guidance.</p>
      </section>

      <section className="categoryGrid" aria-label="Browse tools by category">
        <Link className="categoryCard" href="/tools/category/image">
          <span aria-hidden="true">▧</span><div><h2>Image Tools</h2><p>Compress, resize, crop and convert images.</p></div><b>Explore →</b>
        </Link>
        <Link className="categoryCard" href="/tools/category/video">
          <span aria-hidden="true">▶</span><div><h2>Creator Tools</h2><p>Extract frames, inspect files and make GIFs.</p></div><b>Explore →</b>
        </Link>
        <Link className="categoryCard" href="/tools/category/pdf">
          <span aria-hidden="true">▤</span><div><h2>PDF Tools</h2><p>Convert, compress and merge documents.</p></div><b>Explore →</b>
        </Link>
      </section>

      <div className="toolsContentFrame">
        <section id="tools" className="toolsGrid" aria-label="Essential tools">
          {tools.map(([slug, title, description, icon]) => (
            <Link className="toolCard" href={"/tools/" + slug} key={slug}>
              <span className="toolIcon">{icon}</span>
              <div><h2>{title}</h2><p>{description}</p></div>
              <b>Open tool →</b>
            </Link>
          ))}
        </section>
      </div>

      <section className="toolsInfo">
        <h2>Choose the right tool for your task</h2>
        <div className="toolGuides">
          <article>
            <h3>Make an image smaller</h3>
            <p>Use Image Size Reducer when a form specifies a maximum KB or MB size. Use Image Compressor when you want a smaller file at the same dimensions, and Image Resizer when exact pixel dimensions are required.</p>
            <p><Link href="/tools/image-size-reducer">Target a file size</Link> · <Link href="/tools/image-compressor">Compress an image</Link> · <Link href="/tools/image-resizer">Resize dimensions</Link></p>
          </article>
          <article>
            <h3>Prepare or combine documents</h3>
            <p>Use JPG to PDF to create a document from images, PDF to JPG for page images, Compress PDF to reduce supported files, and Merge PDF to combine documents. Check the final page order and readability.</p>
            <p><Link href="/tools/jpg-to-pdf">JPG to PDF</Link> · <Link href="/tools/compress-pdf">Compress PDF</Link> · <Link href="/tools/merge-pdf">Merge PDFs</Link></p>
          </article>
          <article>
            <h3>Work with video files</h3>
            <p>Extract a still frame, create a thumbnail, inspect local file metadata, or make a short animated GIF. Browser support and device memory affect media processing.</p>
            <p><Link href="/tools/video-frame-extractor">Extract a frame</Link> · <Link href="/tools/video-metadata">Inspect metadata</Link> · <Link href="/tools/video-gif-creator">Create a GIF</Link></p>
          </article>
        </div>
      </section>

      <section className="toolsInfo">
        <h2>How to get a reliable result</h2>
        <ol>
          <li>Open the tool that matches the task and select a file from your device.</li>
          <li>Choose the available settings. For compression, compare the output size with the original.</li>
          <li>Preview the result when available and check dimensions, page order or media playback.</li>
          <li>Download the processed file and open it once before sharing or uploading it.</li>
        </ol>
        <p>Results depend on the source file, browser capabilities and device memory. Keep an untouched copy of important originals.</p>
      </section>

      <section className="toolsInfo">
        <h2>Privacy and file handling</h2>
        <p>Vidzora does not require an account. Tools designed for browser-side processing work with files on your device. Processing behavior can vary by tool; check each tool's file-handling notes before using confidential material.</p>
      </section>

      <section className="toolsInfo">
        <h2>Frequently asked questions</h2>
        <details><summary>Which tool should I use for a strict photo KB limit?</summary><p>Use Image Size Reducer for a target file size. If the form also specifies pixel dimensions, resize first and then reduce the file size.</p></details>
        <details><summary>Will compression always keep the original quality?</summary><p>No. Stronger compression can reduce visual quality. Keep the original and compare the exported result.</p></details>
        <details><summary>Do I need to install an app?</summary><p>No installation or account is required for these web tools. A modern browser is recommended.</p></details>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Vidzora</span>
        <span><Link href="/about">About</Link> · <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span>
      </footer>
    </main>
  );
}
