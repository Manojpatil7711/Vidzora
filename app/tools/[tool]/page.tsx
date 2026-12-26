import type {Metadata} from "next";
import Link from "next/link";
import{notFound}from"next/navigation";
import ToolClient from "./ToolClient";
import VideoToolClient from "./VideoToolClient";
import GifCreator from "./GifCreator";

const data={
  "video-frame-extractor":["Video Frame Extractor","Extract a video frame at a chosen timestamp online. Create a JPG or PNG still in your browser without uploading the source video.","Capture an exact video frame locally in your browser without uploading the source.","Choose a video, enter the timestamp, then create the JPG or PNG frame.","video-thumbnail-maker","Create a thumbnail quickly from the video."],
  "video-thumbnail-maker":["Video Thumbnail Maker","Create a thumbnail from a video online. Preview and save a still image in your browser without uploading your source video.","Generate a clean thumbnail locally from your video without uploading it.","Choose a video and create a thumbnail from about one-third into the video.","video-frame-extractor","Use Frame Extractor for an exact timestamp."],
  "video-metadata-viewer":["Video Metadata Viewer","Check a video's file size, duration, dimensions and media type online. Inspect local video details in your browser without uploading the file.","Inspect local video file size, duration, dimensions and MIME type without uploading the video.","Choose a video and review the metadata shown on the page.","video-frame-extractor","Extract a frame when you need a visual output."],
  "video-to-gif":["Video to GIF Creator","Turn a short video clip into an animated GIF online. Set the clip range, frame rate and size, then create the GIF in your browser.","Trim a short video clip and encode an animated GIF locally in your browser with FPS, size, palette and loop controls.","Choose a video, set the clip range and output controls, then create and download the GIF.","video-frame-extractor","Extract a precise frame when you need a still image."],
  "image-compressor":["Image Compressor","Compress JPG, PNG and WebP images online for free. Reduce image file size in your browser and download an optimized image without an account.","Reduce image file size in your browser without uploading the file to a server.","Choose an image, adjust quality, then generate the compressed file.","image-resizer","Resize the image to exact width and height directly in your browser."],
  "compress-image-to-50kb":["Compress Image to 50KB","Compress JPG, PNG or WebP photos to a 20KB, 50KB, 100KB or custom target in your browser. Check the downloaded file size before uploading.","Set a target file size and Vidzora will optimize the image locally in your browser without uploading it.","Choose an image, enter the target size and unit, then generate the optimized file.","image-compressor","Use the general image compressor when you want a simple smaller-file workflow."],
  "image-resizer":["Image Resizer","Resize JPG, PNG and WebP images to exact pixel dimensions online. Set width and height in your browser and download the resized image.","Set an exact width and height for a JPG, PNG or WebP image before downloading it.","Choose an image, enter the dimensions, then generate the resized file.","image-compressor","Compress the resized image if you need a smaller file."],
  "jpg-to-pdf":["JPG to PDF","Convert JPG, PNG and WebP images into a PDF online. Combine selected images into one document in your browser without creating an account.","Turn one or more JPG, PNG or WebP images into a single PDF directly in your browser.","Select one or more images, then generate one PDF file.","merge-pdf","Merge the generated PDF with another PDF when needed."],
  "pdf-to-jpg":["PDF to JPG","Convert PDF pages to JPG images online. Render document pages in your browser and download the resulting images for previews or sharing.","Render each page of a PDF as a JPG image in your browser and download the results.","Choose a PDF and generate JPG files for its pages.","compress-pdf","Compress an image-based PDF when you need a smaller document."],
  "compress-pdf":["Compress PDF","Try to reduce PDF file size with a browser-based tool. Create a smaller supported PDF when possible and keep your original file on your device.","Rebuild an image-based PDF at a smaller size while keeping the original if the rebuilt file is not smaller.","Choose a PDF and generate the compressed version. If compression would make it larger, Vidzora keeps the original.","pdf-to-jpg","Convert PDF pages to JPG when you need individual images."],
  "merge-pdf":["Merge PDF","Merge multiple PDF files into one document online. Select files in the required order and create a combined PDF in your browser.","Combine selected PDF files into a single PDF directly in your browser.","Select multiple PDFs in the order you want, then generate the merged file.","jpg-to-pdf","Create a PDF from images before combining documents."],
  "image-converter":["JPG PNG WebP Converter","Convert images between JPG, PNG and WebP formats online. Choose an output format, generate the converted image in your browser and download it.","Convert an image between JPG, PNG and WebP formats in your browser.","Choose an image, select the output format, then generate the converted file.","image-compressor","Compress the converted image when you need a smaller file."],
  "image-cropper":["Image Cropper","Crop an image online by setting the crop area, then download the result. Useful for profile photos, thumbnails, product images and social graphics.","Crop an image by entering the X, Y, width and height values, then download the cropped file.","Choose an image, set the crop values, then generate the cropped image.","image-resizer","Resize the cropped image to exact dimensions."]
} as const;



const seoGuides: Record<string, { intro: string; steps: string[]; tips: string[]; faqs: [string,string][] }> = {
  "compress-image-to-50kb": {
    intro: "Vidzora Image Size Reducer helps you optimize a JPG, PNG or WebP image toward a chosen file-size target. It is useful for online forms and uploads with KB or MB limits. The browser adjusts image encoding and, when needed, dimensions; because image content and browser encoders vary, always check the downloaded file size before submitting it.",
    steps: ["Choose a JPG, PNG or WebP image from your device.", "Enter a target size and choose KB or MB. Use a realistic target for the image.", "Generate the optimized WebP file, then check its actual size and appearance before uploading it."],
    tips: ["A very small target may require lower quality or smaller dimensions.", "The output is WebP, so check that the website or form accepts WebP before submitting.", "Keep the original image as a backup and verify the final file size; an exact target cannot be guaranteed for every image."],
    faqs: [["Does it guarantee the exact KB size?", "No. The tool optimizes toward the requested size, but browser encoding and image content can affect the final result. Check the downloaded file."], ["Which output format is created?", "The current tool exports an optimized WebP image."], ["Can I use it for an upload size limit?", "Yes. It is designed for this workflow, but confirm both the final size and the destination's accepted formats before uploading."]]
  },
  "image-converter": {
    intro: "Vidzora JPG PNG WebP Converter changes a supported image into JPG, PNG or WebP in your browser. It is useful when a website, app or design workflow requires a particular image format. You can choose the output format and download a separate converted copy without an account.",
    steps: ["Choose a supported image from your device.", "Select JPG, PNG or WebP as the output format.", "Generate the converted image and open it to verify that it looks correct."],
    tips: ["Use PNG when transparency is important; JPG does not preserve transparent pixels.", "WebP can be a practical choice for web images, but confirm that your destination supports it.", "Keep the original file if you may need its original quality or transparency later."],
    faqs: [["Which formats can I export?", "The tool offers JPG, PNG and WebP output."], ["Will transparency be preserved?", "PNG and WebP can support transparency; JPG does not. Check the result if the source has a transparent background."], ["Is the image uploaded?", "The conversion is designed to run locally in your browser."]]
  },
  "video-frame-extractor": {
    intro: "Vidzora Video Frame Extractor captures a still image from a browser-supported video at a timestamp you choose. It can help create reference images, presentation stills or a precise frame for editing. The source video is processed locally, and the captured image can be saved as JPG or PNG.",
    steps: ["Choose a video file that your browser can play.", "Enter the timestamp in seconds and choose JPG or PNG output.", "Capture the frame and download the resulting image; preview it to confirm the intended moment."],
    tips: ["Use seconds for the timestamp and keep it within the video's duration.", "If a frame fails to decode, try a different timestamp or a browser-supported video format.", "Very large source dimensions may be scaled down to keep processing manageable."],
    faqs: [["Can I capture an exact moment?", "Yes. Enter the timestamp and the tool seeks to that position before capturing the frame."], ["Which image formats are available?", "The tool can save a captured frame as JPG or PNG."], ["Does the video leave my device?", "The tool is designed for local browser processing and does not upload the source video."]]
  },
  "video-thumbnail-maker": {
    intro: "Vidzora Video Thumbnail Extractor creates a still image from a browser-supported video for previews, drafts and visual references. It selects a point within the video and lets you save the captured frame as an image. Processing happens in the browser, so the source file does not need to be uploaded.",
    steps: ["Select a video file supported by your browser.", "Load the preview and choose to create the thumbnail.", "Download the generated still image and check that it represents the video clearly."],
    tips: ["Choose a clip with a clear subject and good lighting for a useful thumbnail.", "If the automatically selected frame is not ideal, use Video Frame Extractor to capture a specific timestamp.", "Check the image dimensions before using it on a platform with a required thumbnail size."],
    faqs: [["How is the thumbnail selected?", "The tool captures a still from within the video, approximately one-third of the way through."], ["Can I choose a specific timestamp?", "For precise timestamp selection, use the related Video Frame Extractor."], ["Is the source uploaded?", "The source video is processed locally in the browser."]]
  },
  "video-metadata-viewer": {
    intro: "Vidzora Video Metadata Viewer displays basic details available from a local video file, including file size, duration, dimensions and media type. It is useful for checking a clip before editing, sharing or converting it. Details depend on what the browser can read from the selected file.",
    steps: ["Choose a video file supported by your browser.", "Review the file size, duration, dimensions and media type displayed.", "Use the details to decide whether the clip is suitable for your next workflow."],
    tips: ["The tool reports browser-readable details; it is not a full forensic metadata extractor.", "Frame-rate information may not be available for every file or browser.", "If the video cannot be read, try a common browser-supported format and keep the original file unchanged."],
    faqs: [["What information can I check?", "The tool displays basic file details such as size, duration, dimensions and media type; some additional details may depend on browser support."], ["Does it modify my video?", "No conversion is required to inspect the metadata."], ["Does the video upload to a server?", "The tool reads the selected file locally in your browser."]]
  },
"video-to-gif": {
    intro: "Vidzora Video to GIF Creator turns a short section of a browser-supported video into an animated GIF. You can set the clip's start and end, frame rate, output width, color palette and looping behavior. To keep processing practical on mobile devices, the tool limits clips to 12 seconds and the output to 180 frames.",
    steps: ["Choose a video file and wait for its preview and duration to load.", "Set the start and end times, then adjust FPS, width, colors and looping as needed.", "Create the GIF, review the preview and download the result when it is ready."],
    tips: ["Shorter clips, lower FPS and narrower output widths usually reduce processing time and file size.", "A GIF uses a limited color palette, so gradients and photographic detail may look different from the source video.", "Keep the selected range within 12 seconds and avoid settings that exceed the frame limit."],
    faqs: [["How long can the GIF clip be?", "The current tool limits a GIF selection to 12 seconds."], ["Can I control the GIF size and motion?", "Yes. You can adjust width, frame rate and color count, and choose whether it loops."], ["What is the source file size limit?", "The tool accepts video files up to 500 MB, although smaller files are generally easier to process on mobile devices."]]
  },
"image-compressor": {
    intro: "Vidzora Image Compressor is a free browser-based image compression tool for JPG, PNG and WebP files. It is useful when an image is too large for a website upload, email attachment, online form or social post. The file is processed in your browser, so you can reduce the size without creating an account or sending the source image to a remote upload service.",
    steps: ["Choose a JPG, PNG or WebP image from your phone or computer.", "Adjust the quality setting until the preview and expected file size are suitable.", "Generate the compressed image and download the result. Keep the original if you need the highest-quality copy."],
    tips: ["For photographs, JPG normally gives a useful balance between size and visual quality.", "For screenshots, logos and graphics with transparency, PNG or WebP may be more appropriate.", "If an upload has a strict KB limit, compress first and then check the final file size before submitting it."],
    faqs: [["Does Image Compressor upload my photo?", "The tool is designed for browser-first processing, so the image is handled on your device."], ["Which formats are supported?", "JPG, PNG and WebP are supported by the tool."], ["Will compression reduce quality?", "Compression can reduce visual quality depending on the selected setting. Check the result before replacing your original file."]]
  },
  "image-resizer": {
    intro: "Vidzora Image Resizer lets you change the exact width and height of an image directly in your browser. It is useful for profile pictures, website images, banners, forms and social-media graphics that require specific pixel dimensions. No account is required, and the workflow is designed to keep the source file on your device.",
    steps: ["Select the image you want to resize.", "Enter the required width and height in pixels and review the settings.", "Generate the resized image and download it when the dimensions are correct."],
    tips: ["Keep the aspect ratio when possible to avoid stretched faces and distorted graphics.", "Use exact pixel dimensions when a website or form specifies a required size.", "Resize before compression when you need both precise dimensions and a smaller final file."],
    faqs: [["Can I resize JPG, PNG and WebP?", "The image tool supports common browser image formats including JPG, PNG and WebP."], ["Can I set exact dimensions?", "Yes. Enter the width and height you need before generating the output."], ["Is an account required?", "No account is required for the browser-based tool."]]
  },
  "image-cropper": {
    intro: "Vidzora Image Cropper provides a simple way to remove unwanted areas from an image and create a smaller composition. It is useful for profile photos, document images, thumbnails, product pictures and social graphics. The crop is performed in the browser and the resulting image can be downloaded without a separate editing application.",
    steps: ["Choose the source image from your device.", "Set the crop position and dimensions so only the required area remains.", "Generate and download the cropped image, then resize or compress it if required."],
    tips: ["Crop first when the unwanted area is large, then resize the remaining image.", "For profile pictures, leave enough space around the subject before applying a square crop.", "Keep a copy of the original image because cropping permanently changes the composition of the exported file."],
    faqs: [["What is image cropping?", "Cropping removes parts of an image outside the selected rectangle."], ["Can I use the cropper on phone?", "Yes. The page is designed for a mobile-friendly browser workflow."], ["Can I resize after cropping?", "Yes. The related Image Resizer tool can be used after cropping."]]
  },
  "jpg-to-pdf": {
    intro: "Vidzora JPG to PDF converts one or more JPG, PNG or WebP images into a PDF directly in the browser. This is useful for forms, scanned pages, receipts, assignments, applications and image collections that need to be submitted as a single document. The browser-first workflow avoids the need for an account and keeps the process simple on both mobile and desktop.",
    steps: ["Select one or more images in the order you want them to appear.", "Check the selected files and generate the PDF.", "Download the resulting PDF and open it once to verify that every page is present and readable."],
    tips: ["Select pages in the correct order when preparing a multi-page document.", "Use clear scans and photographs with enough resolution for readable text.", "If the resulting PDF is too large, use Vidzora Compress PDF afterward."],
    faqs: [["Can I convert multiple images?", "Yes. The tool is designed to combine selected images into one PDF."], ["Does it require an account?", "No account is required."], ["Can I compress the generated PDF?", "Yes. Use the Compress PDF tool after creating the document."]]
  },
  "pdf-to-jpg": {
    intro: "Vidzora PDF to JPG converts PDF pages into JPG images in your browser. It can be useful when a website accepts images instead of PDF documents, when you need a preview of individual pages, or when you want to share a specific document page as an image. The output is generated from the PDF pages without requiring an account.",
    steps: ["Choose the PDF file you want to process.", "Let the browser render the document pages and generate JPG outputs.", "Download the generated page images and check their readability before using them elsewhere."],
    tips: ["Large PDFs can take longer to render because every page becomes an image.", "For text-heavy documents, keep the output resolution high enough to read small text.", "If you need one combined document afterward, JPG to PDF can turn the selected images back into a PDF."],
    faqs: [["Does every PDF convert the same way?", "PDFs with unusual features, encryption or unsupported content may not render identically."], ["Can I convert individual pages?", "The tool renders PDF pages as individual JPG outputs."], ["Is the source uploaded?", "The tool is designed around browser-side processing."]]
  },
  "compress-pdf": {
    intro: "Vidzora Compress PDF is designed to reduce the size of supported PDF files directly in the browser. Smaller PDFs are easier to attach to email, upload to application forms and share through messaging services. The tool rebuilds supported image-based PDFs and keeps the original when the generated version would not actually be smaller.",
    steps: ["Choose the PDF you want to reduce.", "Allow the browser to process and rebuild the supported pages.", "Download the smaller result and compare its size with the original before submitting it."],
    tips: ["Keep the original PDF as a backup before compression.", "Scanned and image-heavy PDFs generally have more opportunity for size reduction.", "If the output is not smaller, keeping the original preserves quality and avoids unnecessary conversion."],
    faqs: [["Will every PDF become smaller?", "No. Some PDFs are already optimized or contain content that cannot be reduced effectively."], ["Will the original be deleted?", "No. Keep your original file on your device; the tool generates a separate result."], ["Can I convert the pages to JPG instead?", "Yes. Use PDF to JPG when individual page images are more useful."]]
  },
  "merge-pdf": {
    intro: "Vidzora Merge PDF combines multiple PDF files into a single document in your browser. It is useful for applications, invoices, scanned documents, project paperwork and any workflow where several PDFs need to become one ordered file. You can select the documents in the sequence you want and create one downloadable PDF without an account.",
    steps: ["Select the PDF files you want to combine.", "Arrange or select them in the required document order.", "Generate the merged PDF and open it to confirm that the pages and order are correct."],
    tips: ["Name files clearly before selecting them so you can identify the correct order.", "Keep a copy of the individual PDFs until the merged document has been checked.", "If some pages are images, convert them to PDF first with JPG to PDF and then merge the documents."],
    faqs: [["Can I merge more than two PDFs?", "The tool is designed for combining multiple selected PDF files."], ["Does merging require an account?", "No account is required."], ["Can I create a PDF from images first?", "Yes. JPG to PDF can create a PDF from images before you merge it."]]
  }
};

type P={params:Promise<{tool:string}>};

export function generateStaticParams(){return Object.keys(data).map(tool=>({tool}))}

const seoTitles:Record<string,string>={
 "image-compressor":"Compress Images Online Free – JPG, PNG & WebP",
 "compress-image-to-50kb":"Compress Image to 50KB Online – Free KB Reducer",
 "image-resizer":"Resize Image to Exact Pixels Online",
 "image-converter":"JPG to PNG & WebP Converter Online",
 "image-cropper":"Crop Image Online Free",
 "jpg-to-pdf":"JPG to PDF Converter Online Free",
 "pdf-to-jpg":"PDF to JPG Converter Online Free",
 "compress-pdf":"Compress PDF Online Free",
 "merge-pdf":"Merge PDF Files Online Free",
 "video-frame-extractor":"Video Frame Extractor – Save JPG or PNG",
 "video-thumbnail-maker":"Video Thumbnail Maker Online",
 "video-metadata-viewer":"Video Metadata Viewer – Check Size & Duration",
 "video-to-gif":"Video to GIF Converter Online Free"
};
export async function generateMetadata({params}:P):Promise<Metadata>{
 const {tool}=await params,d=data[tool as keyof typeof data];
 if(!d)return {};
 const title=seoTitles[tool]??d[0],description=d[1],url="/tools/"+tool;
 return {title,description,alternates:{canonical:url},robots:{index:true,follow:true},openGraph:{title:title+" | Vidzora",description,url,type:"website"},twitter:{card:"summary",title:title+" | Vidzora",description}};
}

export default async function Page({params}:P){
 const {tool}=await params;
 if(!(tool in data))notFound();
 const d=data[tool as keyof typeof data];
 const guide=seoGuides[tool];
 const isVideoTool=tool.startsWith("video-");
 const isGifTool=tool==="video-to-gif";
 const canonical="https://vidzora-pi.vercel.app/tools/"+tool;
 const faq=guide?.faqs??[];
 const internalTool=tool==="compress-image-to-50kb"?"image-size-reducer":tool==="video-thumbnail-maker"?"video-thumbnail-extractor":tool==="video-metadata-viewer"?"video-metadata":tool==="video-to-gif"?"video-gif-creator":tool;
 const schema:any={"@context":"https://schema.org","@graph":[
  {"@type":"WebPage","name":d[0],"description":d[1],"url":canonical,"isPartOf":{"@type":"WebSite","name":"Vidzora","url":"https://vidzora-pi.vercel.app/"}},
  {"@type":"SoftwareApplication","name":"Vidzora "+d[0],"applicationCategory":"UtilitiesApplication","operatingSystem":"Web","isAccessibleForFree":true,"description":d[1],"url":canonical,"offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}},
  {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,name:"Home",item:"https://vidzora-pi.vercel.app/"},{"@type":"ListItem","position":2,name:"Tools",item:"https://vidzora-pi.vercel.app/tools"},{"@type":"ListItem","position":3,name:d[0],item:canonical}]}
 ]};
 if(faq.length)schema["@graph"].push({"@type":"FAQPage","mainEntity":faq.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))});
 return <main className="toolsShell toolPageShell">
  <header className="nav"><Link className="brand" href="/">vidzora<span>®</span></Link><nav><Link href="/">Home</Link><Link href="/tools">All tools</Link><Link href="/guides">Guides</Link></nav></header>
  <section className="toolHero"><div className="eyebrow">VIDZORA · FREE ONLINE TOOL</div><h1>{d[0]}</h1><p>{d[2]}</p><div className="breadcrumb"><Link href="/">Home</Link><span> / </span><Link href="/tools">Tools</Link><span> / </span><span>{d[0]}</span></div></section>
  <div className="toolWorkspace">{isGifTool?<GifCreator/>:isVideoTool?<VideoToolClient tool={internalTool as "video-frame-extractor"|"video-thumbnail-extractor"|"video-metadata"}/>:<ToolClient tool={internalTool as any} initialTargetSize={tool==="compress-image-to-50kb"?"50":"500"}/>}</div>
  <section className="section toolGuide"><div><div className="eyebrow">PRACTICAL GUIDE</div><h2>How to use {d[0]}</h2></div><div><p className="guideLead">{guide?.intro??d[2]}</p><h3>Step-by-step instructions</h3><ol>{(guide?.steps??[d[3]]).map((step,i)=><li key={step}><span>{String(i+1).padStart(2,"0")}</span>{step}</li>)}</ol><h3>Tips for better results</h3><ul>{(guide?.tips??[]).map(tip=><li key={tip}>{tip}</li>)}</ul><p className="privacyNote"><strong>File handling:</strong> This tool is designed for browser-first processing. Keep an original copy and review the output before using it.</p><div className="relatedTool"><span>RELATED TOOL</span><Link href={"/tools/"+d[4]}><strong>{d[5]}</strong><b>↗</b></Link><Link href="/tools" className="textLink">Explore all 13 tools →</Link></div></div></section>
  {faq.length>0&&<section className="section faq toolFaq"><div><div className="eyebrow">HELP & ANSWERS</div><h2>Frequently asked questions</h2></div><div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>}
  <section className="toolsInfo"><div className="eyebrow">MORE PRACTICAL HELP</div><h2>Read the detailed Vidzora guides</h2><p>Understand file formats, document limitations and video export settings before you use a result.</p><p><Link className="textLink" href="/guides">Explore all practical guides →</Link></p></section>
  <footer><span>© {new Date().getFullYear()} Vidzora</span><span><Link href="/about">About</Link> · <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <Link href="/guides">Guides</Link></span></footer>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 </main>;
}
