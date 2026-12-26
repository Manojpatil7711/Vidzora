import Link from "next/link";
const tools=[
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
export const metadata={title:"All 13 Free Online Tools",description:"Browse all 13 Vidzora utilities for image compression, target KB sizing, resizing, image conversion, PDF tasks and video creator workflows.",alternates:{canonical:"/tools"},robots:{index:true,follow:true}};
export default function Tools(){
 const schema={"@context":"https://schema.org","@type":"CollectionPage",name:"All 13 Free Online Tools",description:"A curated collection of free image, PDF and video utilities.",url:"https://vidzora-pi.vercel.app/tools",hasPart:tools.map(([slug,name])=>({"@type":"WebApplication",name,url:"https://vidzora-pi.vercel.app/tools/"+slug,applicationCategory:"UtilitiesApplication",isAccessibleForFree:true}))};
 return <main className="toolsShell"><header className="nav"><Link className="brand" href="/">vidzora<span>®</span></Link><nav><Link href="/">Home</Link><a className="toolsNavActive" href="#all-tools">All tools</a><Link href="/guides">Guides</Link></nav></header>
 <section className="toolsHero categoryHero"><div className="eyebrow">THE VIDZORA TOOLKIT</div><h1>All 13 free tools.<br/><em>Nothing you don't need.</em></h1><p>Purpose-built utilities for everyday image, document and video tasks. Choose a tool to open its workspace and practical step-by-step guide.</p><div className="breadcrumb"><Link href="/">Home</Link><span> / </span><span>All tools</span></div></section>
 <section className="categoryGrid"><Link className="categoryCard" href="/tools/category/image"><span>▧</span><div><h2>Image tools</h2><p>Compress, resize, crop and convert.</p><small>5 tools</small></div><b>↗</b></Link><Link className="categoryCard" href="/tools/category/pdf"><span>▤</span><div><h2>PDF tools</h2><p>Convert, compress and merge documents.</p><small>4 tools</small></div><b>↗</b></Link><Link className="categoryCard" href="/tools/category/video"><span>▶</span><div><h2>Creator tools</h2><p>Frames, thumbnails, metadata and GIFs.</p><small>4 tools</small></div><b>↗</b></Link></section>
 <section id="all-tools" className="toolsGrid homeToolGrid">{tools.map(([slug,name,desc,icon,tag])=><Link className="toolCard" href={"/tools/"+slug} key={slug}><div className="toolCardTop"><span className="toolIcon">{icon}</span>{tag&&<span className="toolTag">{tag}</span>}</div><div><h2>{name}</h2><p>{desc}</p></div><b>Open tool <span>↗</span></b></Link>)}</section>
 <section className="toolsInfo"><h2>How to choose a tool</h2><p>For strict photo upload limits, use Image Size Reducer. For a smaller file at the same dimensions, use Image Compressor. For exact pixel dimensions, use Image Resizer. For document workflows, choose one of the PDF tools. For video stills or short animations, use the creator tools.</p></section>
 <footer><span>© {new Date().getFullYear()} Vidzora</span><span><Link href="/about">About</Link> · <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <Link href="/guides">Guides</Link></span></footer>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/></main>;
}