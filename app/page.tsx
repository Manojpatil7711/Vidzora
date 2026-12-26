import Link from "next/link";
import ReferralBanner from "./components/ReferralBanner";

const groups = [
  { slug:"image", icon:"▧", name:"Image tools", desc:"Compress, resize, crop and convert photos.", count:"5 tools" },
  { slug:"pdf", icon:"▤", name:"PDF tools", desc:"Convert pages, compress and combine documents.", count:"4 tools" },
  { slug:"video", icon:"▶", name:"Creator tools", desc:"Extract frames, inspect video and create GIFs.", count:"4 tools" }
];
const tools = [
  ["compress-image-to-50kb","Compress Image to 50KB","Reduce photos to 20KB, 50KB, 100KB, 200KB or a custom target.","↘","Popular · Image"],
  ["image-compressor","Image Compressor","Compress JPG, PNG and WebP images without changing dimensions.","◉","Image"],
  ["image-resizer","Image Resizer","Resize images to exact width and height in pixels.","↔","Image"],
  ["image-cropper","Image Cropper","Crop an image to the exact area you need.","⌗","Image"],
  ["image-converter","Image Format Converter","Convert between JPG, PNG and WebP file formats.","⇄","Image"],
  ["jpg-to-pdf","JPG to PDF Converter","Combine multiple JPG images into one PDF.","▤","PDF"],
  ["pdf-to-jpg","PDF to JPG Converter","Save each PDF page as a JPG image.","▧","PDF"],
  ["compress-pdf","PDF Compressor","Reduce PDF file size with quality controls.","▣","PDF"],
  ["merge-pdf","Merge PDF Files","Combine multiple PDF documents in order.","⊕","PDF"],
  ["video-frame-extractor","Video Frame Extractor","Capture and download a frame at an exact timestamp.","▣","Video"],
  ["video-thumbnail-maker","Video Thumbnail Maker","Create a thumbnail image from your video.","▧","Video"],
  ["video-metadata-viewer","Video Metadata Viewer","View video duration, dimensions, format and file size.","ⓘ","Video"],
  ["video-to-gif","Video to GIF Creator","Convert a short video clip into an animated GIF.","✧","Video"]
] as const;
export const metadata = {
 title:"Free Online Image, PDF & Video Tools | Vidzora",
 description:"Compress photos to target KB sizes, resize images, convert PDFs and create video frames or GIFs with 13 free browser-based tools. No account needed.",
 alternates:{canonical:"/"},
 robots:{index:true,follow:true}
};
export default function Home(){
 return <main className="toolsShell">
  <header className="nav"><Link className="brand" href="/">vidzora<span>®</span></Link><nav><a className="toolsNavActive" href="#tools">Explore tools</a><Link href="/guides">Guides</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></header>
  <section className="toolsHero homeHero">
   <div className="eyebrow"><span className="statusDot"/> FREE ONLINE UTILITIES · NO SIGN-UP</div>
   <h1>Everyday file tasks,<br/><em>made effortless.</em></h1>
   <p>One clean workspace for your images, PDFs and video assets. Get useful results with simple controls — right in your browser.</p>
   <div className="heroActions"><a className="primaryCta" href="#tools">Explore all 13 tools <span>↗</span></a><span className="heroNote">Private by design · Mobile friendly</span></div>
   <div className="heroProof"><span>✦ 13 focused tools</span><span>◈ No account needed</span><span>⌁ Browser-first processing</span></div>
  </section>
  <section className="categoryGrid" aria-label="Tool categories">{groups.map(g=><Link className="categoryCard" href={"/tools/category/"+g.slug} key={g.slug}><span aria-hidden="true">{g.icon}</span><div><h2>{g.name}</h2><p>{g.desc}</p><small>{g.count}</small></div><b>↗</b></Link>)}</section>
  <section id="tools" className="homeToolsSection">
   <div className="sectionIntro"><div><div className="eyebrow">THE TOOLKIT</div><h2>Small tasks. <em>Sorted.</em></h2><p>Choose the exact tool for the job. Every tool has its own instructions and practical tips.</p></div><Link href="/tools" className="textLink">View tool directory ↗</Link></div>
   <div className="toolsGrid homeToolGrid">{tools.map(([slug,name,desc,icon,tag])=><Link className="toolCard" href={"/tools/"+slug} key={slug}><div className="toolCardTop"><span className="toolIcon">{icon}</span>{tag&&<span className="toolTag">{tag}</span>}</div><div><h2>{name}</h2><p>{desc}</p></div><b>Open tool <span>↗</span></b></Link>)}</div>
  </section>
  <section className="toolsInfo homeUseCases"><div className="eyebrow">START WITH YOUR TASK</div><h2>Find the right tool in seconds</h2><div className="useCaseGrid">
   <article><span>01</span><h3>Photo upload limits</h3><p>Need a photo below a specific KB limit? Start with Image Size Reducer, then check the exported file size and accepted format.</p><Link href="/tools/compress-image-to-50kb">Reduce image size ↗</Link></article>
   <article><span>02</span><h3>Documents and forms</h3><p>Convert scans to PDF, turn PDF pages into images, or combine separate documents into one ordered file.</p><Link href="/tools/jpg-to-pdf">Prepare a PDF ↗</Link></article>
   <article><span>03</span><h3>Video content creation</h3><p>Capture a specific frame, make a thumbnail, inspect video details or create a short animated GIF.</p><Link href="/tools/video-frame-extractor">Create video assets ↗</Link></article>
  </div></section>
  <section className="toolsInfo homeFaq"><div className="eyebrow">GOOD TO KNOW</div><h2>Frequently asked questions</h2>
   <details><summary>Are Vidzora tools free to use?</summary><p>Yes. The 13 listed utilities are available without creating an account.</p></details>
   <details><summary>Do I need to install an app?</summary><p>No installation is required. Open a tool in a modern browser on your phone or computer.</p></details>
   <details><summary>Are my files uploaded?</summary><p>Tools are designed for browser-first processing. Check the file-handling note on each tool page, and avoid using any online service for confidential files unless its privacy terms meet your needs.</p></details>
   <details><summary>Will an image always reach the exact KB target?</summary><p>Not always. File content and browser encoding affect the result. Always check the downloaded file size and confirm the destination accepts its format.</p></details>
  </section>
    <section className="toolsInfo homeGuides">
   <div className="eyebrow">PRACTICAL GUIDES</div>
   <h2>Understand the file before you process it</h2>
   <p>Choose a clear workflow, learn what changes during conversion and check the output before sharing or submitting it.</p>
   <div className="useCaseGrid">
    <article><span>01</span><h3>JPG, PNG or WebP?</h3><p>Compare image formats, transparency, file size and compatibility.</p><Link href="/guides/jpg-png-webp-format-guide">Choose an image format ↗</Link></article>
    <article><span>02</span><h3>PDF compression</h3><p>Understand why scanned PDFs behave differently and when text may become an image.</p><Link href="/guides/pdf-compression-quality-guide">Keep PDF text readable ↗</Link></article>
    <article><span>03</span><h3>Video to GIF</h3><p>Balance clip length, frame rate, dimensions and colour count.</p><Link href="/guides/video-to-gif-size-quality-guide">Create a smaller GIF ↗</Link></article>
   </div>
   <p><Link className="textLink" href="/guides">Explore all practical guides →</Link></p>
  </section>
  <ReferralBanner />
<footer><span>© {new Date().getFullYear()} Vidzora. Useful tools, thoughtfully made.</span><span><Link href="/about">About</Link> · <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <Link href="/guides">Guides</Link></span></footer>
 </main>;
}