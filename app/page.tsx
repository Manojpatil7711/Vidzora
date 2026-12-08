import Link from "next/link";

const featuredTools = [
  ["image-compressor", "Image Compressor", "Reduce JPG, PNG and WebP file size.", "🗜️"],
  ["image-size-reducer", "Image Size Reducer", "Target an exact KB size for online forms.", "📉"],
  ["image-resizer", "Image Resizer", "Set exact image dimensions and banner sizes.", "↔️"],
  ["jpg-to-pdf", "JPG to PDF", "Combine photos and scans into a PDF.", "📄"],
  ["compress-pdf", "Compress PDF", "Reduce supported PDF file sizes.", "📦"],
  ["merge-pdf", "Merge PDF", "Combine multiple PDF documents.", "🔗"],
  ["video-frame-extractor", "Video Frame Extractor", "Save a still frame from your own video.", "🎞️"],
  ["video-thumbnail-extractor", "Video Thumbnail Maker", "Create a thumbnail from a video file.", "🖼️"],
  ["video-gif-creator", "Video to GIF", "Create short animated GIFs in your browser.", "✨"]
] as const;

export const metadata = {
  title: "Free Online Image, PDF & Creator Tools | Vidzora",
  description: "Use practical free online tools to compress and resize images, target exact KB sizes, convert and manage PDFs, and create video frames, thumbnails and GIFs. No account required.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true }
};

export default function Home() {
  return (
    <main className="toolsShell">
      <header className="nav">
        <Link className="brand" href="/">Vidzora<span>•</span></Link>
        <nav><a className="toolsNavActive" href="#tools">Core Tools</a><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav>
      </header>

      <section className="toolsHero">
        <div className="eyebrow">VIDZORA • FREE ONLINE UTILITIES</div>
        <h1>Useful tools.<br /><em>Nothing unnecessary.</em></h1>
        <p>Get everyday file tasks done in one simple workspace. Compress and resize images, prepare PDFs, and create useful assets from your own videos — directly in your browser, with no account required.</p>
        <p><a className="freeToolsCta" href="#tools">Explore core tools ↓</a></p>
      </section>

      <section className="categoryGrid" aria-label="Browse tools by category">
        <Link className="categoryCard" href="/tools/category/image">
          <span aria-hidden="true">▧</span><div><h2>Image Tools</h2><p>Compress, resize, crop and convert images.</p></div><b>Explore →</b>
        </Link>
        <Link className="categoryCard" href="/tools/category/pdf">
          <span aria-hidden="true">▤</span><div><h2>PDF Tools</h2><p>Convert, compress and combine documents.</p></div><b>Explore →</b>
        </Link>
        <Link className="categoryCard" href="/tools/category/video">
          <span aria-hidden="true">▶</span><div><h2>Creator Tools</h2><p>Extract frames, make thumbnails and create GIFs.</p></div><b>Explore →</b>
        </Link>
      </section>

      <div className="toolsContentFrame">
        <section id="tools" className="toolsGrid" aria-label="Essential Vidzora tools">
          {featuredTools.map(([slug, title, description, icon]) => (
            <Link className="toolCard" href={"/tools/" + slug} key={slug}>
              <span className="toolIcon">{icon}</span>
              <div><h2>{title}</h2><p>{description}</p></div>
              <b>Open tool →</b>
            </Link>
          ))}
        </section>
      </div>

      <section className="toolsInfo">
        <h2>Choose the right tool</h2>
        <div className="toolGuides">
          <article>
            <h3>Reduce image size for forms</h3>
            <p>Use Image Size Reducer when an upload specifies a maximum KB limit. Use Image Compressor to reduce file size while keeping the same dimensions, or Image Resizer when exact pixel dimensions are required.</p>
            <p><Link href="/tools/image-size-reducer">Target image KB</Link> · <Link href="/tools/image-compressor">Compress an image</Link> · <Link href="/tools/image-resizer">Resize dimensions</Link></p>
          </article>
          <article>
            <h3>Prepare PDF documents</h3>
            <p>Convert images to PDF, turn PDF pages into images, reduce supported PDF files, or combine several documents. Always open the exported file once to check page order and readability.</p>
            <p><Link href="/tools/jpg-to-pdf">JPG to PDF</Link> · <Link href="/tools/compress-pdf">Compress PDF</Link> · <Link href="/tools/merge-pdf">Merge PDFs</Link></p>
          </article>
          <article>
            <h3>Create video assets</h3>
            <p>Capture a still frame, create a thumbnail, or turn a short section of your own video into an animated GIF. Processing depends on browser support and device memory.</p>
            <p><Link href="/tools/video-frame-extractor">Extract a frame</Link> · <Link href="/tools/video-thumbnail-extractor">Make a thumbnail</Link> · <Link href="/tools/video-gif-creator">Create a GIF</Link></p>
          </article>
        </div>
      </section>

      <section className="toolsInfo">
        <h2>Privacy and file handling</h2>
        <p>Vidzora does not require an account. Tools designed for browser-side processing work with files on your device. Processing behavior can vary by tool and browser, so check the instructions on each tool page and keep an original copy of important files.</p>
      </section>

      <section className="toolsInfo">
        <h2>Frequently asked questions</h2>
        <details><summary>Are Vidzora tools free?</summary><p>Yes. The listed browser-based utilities are available without creating an account.</p></details>
        <details><summary>Which tool should I use for a strict photo KB limit?</summary><p>Use Image Size Reducer to target a file size. If the form also specifies pixel dimensions, resize the image first and then reduce its file size.</p></details>
        <details><summary>Do I need to install an app?</summary><p>No installation is required. Use a modern browser; large files may need more device memory and processing time.</p></details>
        <details><summary>Why might a file fail to process?</summary><p>The file may be damaged, unsupported, or too large for the available browser memory. Try a supported format or a smaller copy.</p></details>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Vidzora</span>
        <span><Link href="/about">About</Link> · <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span>
      </footer>
    </main>
  );
}
