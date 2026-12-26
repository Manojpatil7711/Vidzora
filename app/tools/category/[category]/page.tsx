import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/lib/guides";

const categories = {
 image:{title:"Free Online Image Tools",description:"Compress images, reduce photo size to a target KB, resize pictures, convert JPG PNG WebP and crop images online.",intro:"Choose the image task that matches your requirement. These browser-first utilities help prepare images for online forms, profile photos, websites and everyday sharing. Keep the original and check the exported dimensions, format and file size.",tools:[["compress-image-to-50kb","Compress Image to 50KB","Reduce photos to 20KB, 50KB, 100KB or a custom KB target."],["image-compressor","Image Compressor","Compress JPG, PNG and WebP without changing dimensions manually."],["image-resizer","Image Resizer","Set exact width and height in pixels."],["image-cropper","Image Cropper","Crop photos for forms, profiles and designs."],["image-converter","Image Format Converter","Convert between JPG, PNG and WebP."]],tips:["For strict upload limits, check both file size and accepted image format.","Resize dimensions before compression when the image is much larger than required.","Keep transparency with PNG or WebP; JPG does not preserve transparent pixels."]},
 pdf:{title:"Free Online PDF Tools",description:"Convert JPG images to PDF, export PDF pages to JPG, compress supported PDFs and merge documents online.",intro:"Prepare everyday documents using focused PDF utilities. Combine scanned pages, export page images, reduce supported file sizes or merge multiple PDFs. Always open the exported document and check readability and page order before submitting it.",tools:[["jpg-to-pdf","JPG to PDF","Combine supported images into one PDF."],["pdf-to-jpg","PDF to JPG","Render PDF pages as separate JPG images."],["compress-pdf","Compress PDF","Try to reduce supported PDF file sizes."],["merge-pdf","Merge PDF","Combine multiple PDF documents in sequence."]],tips:["Keep an untouched copy of each source document.","Check page order and orientation after merging.","Compression results depend on the PDF content; some files may not become smaller."]},
 video:{title:"Free Online Video & Creator Tools",description:"Extract video frames, make thumbnails, inspect video metadata and create short animated GIFs online.",intro:"Create useful visual assets from video files you own or are authorized to edit. Capture a specific moment, make a preview image, inspect basic file details or turn a short clip into a GIF. Processing depends on browser support and device memory.",tools:[["video-frame-extractor","Video Frame Extractor","Capture a still image at a chosen timestamp."],["video-thumbnail-maker","Video Thumbnail Maker","Create a still thumbnail from a video."],["video-metadata-viewer","Video Metadata Viewer","Inspect file size, duration, dimensions and media type."],["video-to-gif","Video to GIF Creator","Create a short animated GIF with output controls."]],tips:["Use a browser-supported video format and keep large files manageable on mobile.","Check duration and dimensions before editing.","Preview the exported image or GIF before sharing it."]}
} as const;

const categoryEducation = {
 image: {
  heading: "Image preparation: file size, dimensions and format are different",
  paragraphs: [
   "A photo can meet a KB limit and still have the wrong pixel dimensions. It can also have the right dimensions but use a file format that the receiving form does not accept. Check all three requirements before you process an image: maximum file size, required width and height, and accepted format.",
   "Use the target-size reducer when a form gives a strict KB limit. Use the Image Compressor when you want a smaller file but need to keep the same dimensions. Use the Image Resizer when the width or height must match a specification. Cropping changes the visible area, so use it only when you need to remove part of the image.",
   "JPG is often practical for photographs, PNG is useful for sharp graphics and transparency, and WebP can be efficient when the destination accepts it. Converting formats does not restore detail already lost in the source. Keep the original and inspect the exported image before uploading."
  ],
  bullets: [
   "Read the destination's instructions before choosing a format.",
   "Do not confuse KB file size with pixel dimensions.",
   "For transparent graphics, avoid JPG unless a solid background is acceptable.",
   "Open the downloaded result and check its actual file size."
  ],
  guideLinks: [{ label: "JPG vs PNG vs WebP guide", href: "/guides/jpg-png-webp-format-guide" }]
 },
 pdf: {
  heading: "PDF tasks: conversion, merging and compression do different jobs",
  paragraphs: [
   "JPG to PDF creates a document from selected images. PDF to JPG renders document pages as image files. Merge PDF combines multiple documents in the order you select them. These operations are not interchangeable, so choose the tool that matches the result you need.",
   "The current Vidzora PDF compressor rebuilds each page as a JPEG image inside a new PDF. This can reduce the size of some scanned documents, but the output may no longer contain selectable text and may not preserve form fields, links, annotations, bookmarks or digital signatures. If those features matter, keep and use the original PDF instead.",
   "After any PDF operation, check page count, order, orientation, small text, stamps and signatures. If the document is digitally signed or must remain searchable or fillable, do not replace it with a flattened copy unless the receiving organisation explicitly allows that."
  ],
  bullets: [
   "Keep an untouched copy of every source PDF.",
   "Select merge files in the intended page order.",
   "Check every page after conversion or merging.",
   "Do not compress a digitally signed or fillable document without checking its requirements."
  ],
  guideLinks: [
   { label: "PDF compression and readability guide", href: "/guides/pdf-compression-quality-guide" },
   { label: "PDF merge checklist", href: "/guides/merge-pdf-order-and-checklist" }
  ]
 },
 video: {
  heading: "Video tools: choose between a still image, file details and an animation",
  paragraphs: [
   "Use Video Frame Extractor when you need a still from an exact timestamp. Use Video Thumbnail Maker when a representative preview is enough. Use Video Metadata Viewer to inspect basic file details such as size, duration, dimensions and media type. Use Video to GIF only when a short, silent loop is the right output.",
   "Video decoding depends on the codec inside the file and the browser's support for it. A file may have a familiar extension but still fail to play if its internal codec is unsupported. Large videos also require more device memory, so a smaller source copy may be easier to process on a phone.",
   "GIFs have no audio and can become large because they store a sequence of image frames. Shorten the clip before increasing frame rate or width. If you need sound, a long duration or better photographic compression, keep a video format instead of converting it to GIF."
  ],
  bullets: [
   "Keep the source video and check the selected timestamp.",
   "Use metadata to check dimensions and duration before editing.",
   "For GIFs, balance clip length, FPS, width and colour count.",
   "Preview the exported image or animation on the device where it will be viewed."
  ],
  guideLinks: [
   { label: "Extract a clear video frame", href: "/guides/extract-video-frame-guide" },
   { label: "Make a smaller video GIF", href: "/guides/video-to-gif-size-quality-guide" },
   { label: "Understand video metadata", href: "/guides/understand-video-metadata" }
  ]
 }
} as const;

type CategoryKey=keyof typeof categories;
export function generateStaticParams(){return Object.keys(categories).map(category=>({category}));}
export async function generateMetadata({params}:{params:Promise<{category:string}>}):Promise<Metadata>{
 const {category}=await params;if(!(category in categories))return {};
 const item=categories[category as CategoryKey],canonical="/tools/category/"+category;
 return {title:item.title,description:item.description,alternates:{canonical},openGraph:{title:item.title+" | Vidzora",description:item.description,url:canonical,siteName:"Vidzora",type:"website"},twitter:{card:"summary",title:item.title+" | Vidzora",description:item.description},robots:{index:true,follow:true}};
}
export default async function CategoryPage({params}:{params:Promise<{category:string}>}){
 const {category}=await params;if(!(category in categories))notFound();const item=categories[category as CategoryKey];const education=categoryEducation[category as CategoryKey];
 const schema={"@context":"https://schema.org","@type":"CollectionPage",name:item.title,description:item.description,url:"https://vidzora-pi.vercel.app/tools/category/"+category,hasPart:item.tools.map(([slug,title])=>({"@type":"WebApplication",name:title,url:"https://vidzora-pi.vercel.app/tools/"+slug,applicationCategory:"UtilitiesApplication",isAccessibleForFree:true}))};
 return <main className="toolsShell"><header className="nav"><Link className="brand" href="/">vidzora<span>®</span></Link><nav><Link href="/">Home</Link><Link href="/tools">All tools</Link><Link href="/guides">Guides</Link></nav></header>
 <section className="toolsHero categoryHero"><div className="eyebrow">VIDZORA TOOL COLLECTION</div><h1>{item.title}<br/><em>One clear tool for each task.</em></h1><p>{item.description}</p><div className="breadcrumb"><Link href="/">Home</Link><span> / </span><Link href="/tools">Tools</Link><span> / </span><span>{category}</span></div></section>
 <section className="toolsInfo categoryIntro"><h2>Choose the right tool</h2><p>{item.intro}</p></section>
 <section className="toolsGrid categoryToolGrid" aria-label={item.title}>{item.tools.map(([slug,title,description])=><Link className="toolCard" href={"/tools/"+slug} key={slug}><span className="toolIcon">✦</span><div><h2>{title}</h2><p>{description}</p></div><b>Open tool <span>↗</span></b></Link>)}</section>
 <section className="toolsInfo"><h2>Tips for better results</h2><ul>{item.tips.map(t=><li key={t}>{t}</li>)}</ul><p><Link className="textLink" href="/tools">Browse all 13 tools ↗</Link></p></section>
 <section className="toolsInfo categoryGuide">
  <div className="eyebrow">PRACTICAL KNOW-HOW</div>
  <h2>{education.heading}</h2>
  {education.paragraphs.map((paragraph)=><p key={paragraph}>{paragraph}</p>)}
  <ul>{education.bullets.map((tip)=><li key={tip}>{tip}</li>)}</ul>
  <h3>Read the detailed guides</h3>
  <ul>{education.guideLinks.map((guide)=><li key={guide.href}><Link className="textLink" href={guide.href}>{guide.label} ↗</Link></li>)}</ul>
 </section>
 <footer><span>© {new Date().getFullYear()} Vidzora</span><span><Link href="/about">About</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <Link href="/guides">Guides</Link></span></footer>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 </main>;
}