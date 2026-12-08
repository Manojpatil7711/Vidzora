import Link from "next/link";

const groups = [
  { slug:"image", icon:"▧", name:"Image tools", desc:"Compress, resize, crop and convert photos.", count:"5 tools" },
  { slug:"pdf", icon:"▤", name:"PDF tools", desc:"Convert pages, compress and combine documents.", count:"4 tools" },
  { slug:"video", icon:"▶", name:"Creator tools", desc:"Extract frames, inspect video and create GIFs.", count:"4 tools" }
];
const tools = [
  ["compress-image-to-50kb","Image Size Reducer","Reduce a photo toward a target KB or MB size.","↘","Popular"],
  ["image-compressor","Image Compressor","Make JPG, PNG and WebP files smaller.","◉",""],
  ["image-resizer","Image Resizer","Set precise width and height in pixels.","↔",""],
  ["image-cropper","Image Cropper","Crop photos for profiles, forms and designs.","⌗",""],
  ["image-converter","Image Format Converter","Convert JPG, PNG and WebP formats.","⇄",""],
  ["jpg-to-pdf","JPG to PDF","Turn multiple images into one PDF document.","▤",""],
  ["pdf-to-jpg","PDF to JPG","Export PDF pages as separate JPG images.","▧",""],
  ["compress-pdf","Compress PDF","Reduce supported PDF file sizes.","▣",""],
  ["merge-pdf","Merge PDF","Combine multiple PDFs in the right order.","⊕",""],
  ["video-frame-extractor","Video Frame Extractor","Save a still image at a chosen timestamp.","▣",""],
  ["video-thumbnail-maker","Video Thumbnail Maker","Create a still thumbnail from a video.","▧",""],
  ["video-metadata-viewer","Video Metadata Viewer","Check duration, dimensions and file size.","ⓘ",""],
  ["video-to-gif","Video to GIF Creator","Turn a short clip into an animated GIF.","✧",""]
] as const;
export const metadata = {
 title:"Free Online Image, PDF & Video Tools | Vidzora",
 description:"Use 13 practical free online tools to compress and resize images, reduce photos to a target KB size, convert and manage PDFs, and create video frames and GIFs. No account required.",
 alternates:{canonical:"/"},
 robots:{index:true,follow:true}
};
export default function Home(){
 return <main className="toolsShell">
  <header className="nav"><Link className="brand" href="/">vidzora<span>®</span></Link><nav><a className="toolsNavActive" href="#tools">Explore tools</a><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></header>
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
  <footer><span>© {new Date().getFullYear()} Vidzora. Useful tools, thoughtfully made.</span><span><Link href="/about">About</Link> · <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span></footer>
 </main>;
}