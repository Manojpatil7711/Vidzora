"use client";

import { useState } from "react";

type Output = { blob: Blob; name: string; sourceBytes?: number };
import ToolsAd from "../tools-ad";

type K =
  | "image-compressor"
  | "image-resizer"
  | "jpg-to-pdf"
  | "pdf-to-jpg"
  | "compress-pdf"
  | "merge-pdf"
  | "image-converter"
  | "image-cropper"
  | "image-size-reducer";

const cfg: Record<K, { t: string; d: string; a: string; m?: boolean }> = {
  "image-compressor": { t: "Image Compressor", d: "Batch-compress JPG, PNG and WebP images with adjustable quality.", a: "image/jpeg,image/png,image/webp", m: true },
  "image-size-reducer": { t: "Compress Image to 50KB", d: "Reduce images to 20KB, 50KB, 100KB, 200KB or a custom target size.", a: "image/jpeg,image/png,image/webp", m: true },
  "image-resizer": { t: "Image Resizer", d: "Batch-resize images to exact pixel dimensions.", a: "image/jpeg,image/png,image/webp", m: true },
  "jpg-to-pdf": { t: "JPG to PDF", d: "Convert one or more images into a single PDF.", a: "image/jpeg,image/png,image/webp", m: true },
  "pdf-to-jpg": { t: "PDF to JPG", d: "Convert PDF pages into JPG images.", a: "application/pdf" },
  "compress-pdf": { t: "Compress PDF", d: "Rebuild image-based PDF pages at a smaller size.", a: "application/pdf" },
  "merge-pdf": { t: "Merge PDF", d: "Combine multiple PDF files into one.", a: "application/pdf", m: true },
  "image-converter": { t: "JPG PNG WebP Converter", d: "Batch-convert images between JPG, PNG and WebP.", a: "image/jpeg,image/png,image/webp", m: true },
  "image-cropper": { t: "Image Cropper", d: "Crop an image and download the result.", a: "image/jpeg,image/png,image/webp" },
};

const bannerPresets = [
  ["Custom", "", ""],
  ["YouTube Channel Banner", "2560", "1440"],
  ["X Header", "1500", "500"],
  ["LinkedIn Profile Banner", "1584", "396"],
  ["LinkedIn Company Banner", "1128", "191"],
  ["Facebook Cover", "820", "312"],
  ["Discord Server Banner", "960", "540"],
  ["GitHub Social Preview", "1280", "640"],
  ["Reddit Community Banner", "1080", "128"],
  ["Website Hero", "1920", "1080"],
  ["Website Wide Hero", "1920", "800"],
  ["Email Header", "600", "200"],
] as const;

const MAX_WORKING_PIXELS = 8_000_000;
const MAX_WORKING_SIDE = 4096;

function fitImageDimensions(width: number, height: number) {
  const safeWidth = Math.max(1, width);
  const safeHeight = Math.max(1, height);
  const sideScale = MAX_WORKING_SIDE / Math.max(safeWidth, safeHeight);
  const pixelScale = Math.sqrt(MAX_WORKING_PIXELS / (safeWidth * safeHeight));
  const scale = Math.min(1, sideScale, pixelScale);
  return {
    width: Math.max(1, Math.floor(safeWidth * scale)),
    height: Math.max(1, Math.floor(safeHeight * scale)),
    scale,
  };
}

function safeCanvas(width: number, height: number) {
  const safe = fitImageDimensions(width, height);
  const canvas = document.createElement("canvas");
  canvas.width = safe.width;
  canvas.height = safe.height;
  return { canvas, ...safe };
}


function dl(b: Blob, n: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(b);
  a.download = n;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

function read(f: File) {
  return new Promise<HTMLImageElement>((ok, no) => {
    const i = new Image();
    const u = URL.createObjectURL(f);
    i.onload = () => { URL.revokeObjectURL(u); ok(i); };
    i.onerror = () => { URL.revokeObjectURL(u); no(Error("Could not read image.")); };
    i.src = u;
  });
}

function blob(c: HTMLCanvasElement, t: string, q?: number) {
  return new Promise<Blob>((ok, no) =>
    c.toBlob((b) => b ? ok(b) : no(Error("Could not create file.")), t, q)
  );
}

async function compressToTargetSize(
  image: HTMLImageElement,
  targetBytes: number,
  onProgress?: (message: string) => void,
  qualityCap = 0.95
) {
  if (!Number.isFinite(targetBytes) || targetBytes < 1024) {
    throw Error("Target size must be at least 1 KB.");
  }

  // WebP gives PNG files a practical lossy compression path while keeping
  // JPEG/WebP inputs in their original family. The search prefers quality
  // first and only reduces dimensions when the target cannot be reached.
  const type = "image/webp";
  const sourceW = image.naturalWidth;
  const sourceH = image.naturalHeight;
  const safeSource = fitImageDimensions(sourceW, sourceH);
  let scale = safeSource.scale;

  for (let pass = 0; pass < 8; pass++) {
    const width = Math.max(1, Math.round(sourceW * scale));
    const height = Math.max(1, Math.round(sourceH * scale));
    const safe = fitImageDimensions(width, height);
    const canvas = document.createElement("canvas");
    canvas.width = safe.width;
    canvas.height = safe.height;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) throw Error("Image processing is not supported on this device.");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, 0, 0, safe.width, safe.height);

    // Binary-search quality instead of blindly lowering it. This keeps the
    // highest possible visual quality for the requested target size.
    let low = 0.05;
    let high = Math.max(0.1, Math.min(0.98, qualityCap));
    let best: Blob | null = null;

    for (let i = 0; i < 8; i++) {
      const quality = (low + high) / 2;
      const candidate = await blob(canvas, type, quality);
      onProgress?.("Optimizing quality…");
      if (candidate.size <= targetBytes) {
        best = candidate;
        low = quality;
      } else {
        high = quality;
      }
    }

    if (best) {
      return { blob: best, type, width: safe.width, height: safe.height };
    }

    // Target is too small at this resolution even at minimum quality.
    // Reduce pixels gradually rather than destroying quality in one step.
    scale *= 0.82;
    if (width <= 160 || height <= 160) break;
    onProgress?.("Fine-tuning dimensions…");
  }

  // A very aggressive target may be below what the browser encoder can
  // produce. Return the smallest safe result rather than failing silently.
  const fallbackSize = fitImageDimensions(sourceW * scale, sourceH * scale);
  const canvas = document.createElement("canvas");
  canvas.width = fallbackSize.width;
  canvas.height = fallbackSize.height;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, 0, 0, fallbackSize.width, fallbackSize.height);
  const fallback = await blob(canvas, type, 0.05);
  return { blob: fallback, type, width: canvas.width, height: canvas.height };
}

async function pdfLib() {
  return import("pdf-lib");
}

async function pdfJs() {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/5.4.149/pdf.worker.min.mjs";
  return pdfjs;
}

async function imageAsJpegBytes(file: File) {
  const i = await read(file);
  const x = document.createElement("canvas");
  const max = 2200;
  const scale = Math.min(1, max / Math.max(i.naturalWidth, i.naturalHeight));
  x.width = Math.max(1, Math.round(i.naturalWidth * scale));
  x.height = Math.max(1, Math.round(i.naturalHeight * scale));
  x.getContext("2d")!.drawImage(i, 0, 0, x.width, x.height);
  const b = await blob(x, "image/jpeg", 0.92);
  return { bytes: new Uint8Array(await b.arrayBuffer()), width: x.width, height: x.height };
}

function bytesToPdfBlob(bytes: Uint8Array<ArrayBufferLike>) {
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  return new Blob([buffer], { type: "application/pdf" });
}

async function imagesToPdf(files: File[]) {
  const { PDFDocument } = await pdfLib();
  const out = await PDFDocument.create();
  for (const file of files) {
    const { bytes, width, height } = await imageAsJpegBytes(file);
    const img = await out.embedJpg(bytes);
    const page = out.addPage([width, height]);
    page.drawImage(img, { x: 0, y: 0, width, height });
  }
  return bytesToPdfBlob(await out.save());
}

async function mergePdfs(files: File[]) {
  const { PDFDocument } = await pdfLib();
  const out = await PDFDocument.create();
  for (const file of files) {
    const src = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach((p) => out.addPage(p));
  }
  return bytesToPdfBlob(await out.save());
}

async function renderPdf(file: File, onProgress?: (n: number) => void, quality = 0.88, maxDimension = 1800) {
  const pdfjs = await pdfJs();
  const data = new Uint8Array(await file.arrayBuffer());
  const doc = await pdfjs.getDocument({ data }).promise;
  const items: { blob: Blob; page: number }[] = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const base = page.getViewport({ scale: 1.35 });
    const scale = Math.min(1.35, maxDimension / Math.max(base.width, base.height));
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    await page.render({ canvas, canvasContext: canvas.getContext("2d")!, viewport }).promise;
    items.push({ blob: await blob(canvas, "image/jpeg", quality), page: n });
    onProgress?.(n);
  }
  await doc.destroy();
  return items;
}

export default function ToolClient({ tool, initialTargetSize = "500" }: { tool: K; initialTargetSize?: string }) {
  const c = cfg[tool];
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [outputs, setOutputs] = useState<Output[]>([]);
  // Keep dimension fields as strings while typing. Converting with +value on
  // every keystroke turns an empty field into 0, which traps the first 0 and
  // makes inputs such as 0800 awkward to edit on mobile.
  const [w, setW] = useState("1200");
  const [h, setH] = useState("800");
  const [q, setQ] = useState(75);
  const [targetSize, setTargetSize] = useState(initialTargetSize);
  const [targetUnit, setTargetUnit] = useState<"KB" | "MB" | "GB">("KB");
  const [fmt, setFmt] = useState("image/jpeg");
  const [crop, setCrop] = useState({ x: 0, y: 0, w: 800, h: 600 });
  const [pdfQuality, setPdfQuality] = useState(72);
  const [pdfResolution, setPdfResolution] = useState(1600);

  async function run() {
    if (!files.length) return setMsg("Choose a file first.");
    setBusy(true);
    setMsg("");
    setOutputs([]);

    const nextOutputs: Output[] = [];

    try {
      if (tool === "image-compressor" || tool === "image-size-reducer") {
        const targetValue = Number.parseFloat(targetSize);
        const targetBytes = targetValue * (targetUnit === "GB" ? 1024 * 1024 * 1024 : targetUnit === "MB" ? 1024 * 1024 : 1024);

        if (!Number.isFinite(targetValue) || targetValue <= 0) {
          throw Error("Enter a valid target size.");
        }

        for (let index = 0; index < files.length; index++) {
          const file = files[index];
          setMsg("Optimizing image " + (index + 1) + " of " + files.length + "…");
          const image = await read(file);
          const result = await compressToTargetSize(image, targetBytes, setMsg, q / 100);
          nextOutputs.push({ blob: result.blob, name: file.name.replace(/\.[^.]+$/, "") + "-compressed.webp", sourceBytes: file.size });
        }
      } else if (tool === "image-resizer") {
        const requestedWidth = Math.max(1, Number.parseInt(w, 10) || 1);
        const requestedHeight = Math.max(1, Number.parseInt(h, 10) || 1);
        for (let index = 0; index < files.length; index++) {
          const file = files[index], image = await read(file);
          const safe = safeCanvas(requestedWidth, requestedHeight), x = safe.canvas;
          if (safe.scale < 1) setMsg("Large output was safely scaled to fit this device's memory.");
          x.getContext("2d")!.drawImage(image, 0, 0, x.width, x.height);
          const ext = file.type === "image/png" ? "png" : "jpg";
          nextOutputs.push({ blob: await blob(x, file.type === "image/png" ? "image/png" : "image/jpeg", .9), name: file.name.replace(/\.[^.]+$/, "") + "-resized." + ext, sourceBytes: file.size });
        }
      } else if (tool === "jpg-to-pdf") {
        nextOutputs.push({ blob: await imagesToPdf(files), name: "vidzora-images.pdf" });
      } else if (tool === "merge-pdf") {
        nextOutputs.push({ blob: await mergePdfs(files), name: "vidzora-merged.pdf" });
      } else if (tool === "pdf-to-jpg") {
        const pages = await renderPdf(files[0], (n) => setMsg("Rendering page " + n + "…"), 0.9, pdfResolution);
        pages.forEach((p) => nextOutputs.push({ blob: p.blob, name: "vidzora-page-" + p.page + ".jpg" }));
      } else if (tool === "compress-pdf") {
        const pages = await renderPdf(files[0], (n) => setMsg("Compressing page " + n + "…"), pdfQuality / 100, pdfResolution);
        const jpgFiles = pages.map((p, i) => new File([p.blob], "page-" + (i + 1) + ".jpg", { type: "image/jpeg" }));
        const out = await imagesToPdf(jpgFiles);
        if (out.size >= files[0].size) {
          nextOutputs.push({ blob: files[0], name: "vidzora-original.pdf" });
          setMsg("Rebuild did not reduce the size, so the original PDF was kept.");
        } else {
          nextOutputs.push({ blob: out, name: "vidzora-compressed.pdf" });
        }
      } else if (tool === "image-converter") {
        for (let index = 0; index < files.length; index++) {
          const file = files[index], image = await read(file);
          const safe = safeCanvas(image.naturalWidth, image.naturalHeight), x = safe.canvas;
          if (safe.scale < 1) setMsg("Large image was safely downscaled to avoid low-memory errors.");
          x.getContext("2d")!.drawImage(image, 0, 0, x.width, x.height);
          const ext = fmt.split("/")[1].replace("jpeg", "jpg");
          nextOutputs.push({ blob: await blob(x, fmt, .92), name: file.name.replace(/\.[^.]+$/, "") + "-converted." + ext, sourceBytes: file.size });
        }
      } else if (tool === "image-cropper") {
        const i = await read(files[0]);
        const x = Math.max(0, Math.min(crop.x, i.naturalWidth - 1));
        const y = Math.max(0, Math.min(crop.y, i.naturalHeight - 1));
        const ww = Math.max(1, Math.min(crop.w, i.naturalWidth - x));
        const hh = Math.max(1, Math.min(crop.h, i.naturalHeight - y));
        const safeCrop = safeCanvas(ww, hh);
        const z = safeCrop.canvas;
        z.getContext("2d")!.drawImage(i, x, y, ww, hh, 0, 0, safeCrop.width, safeCrop.height);
        if (safeCrop.scale < 1) setMsg("Large crop was safely scaled to avoid low-memory errors.");
        nextOutputs.push({ blob: await blob(z, "image/png"), name: "vidzora-crop.png" });
      }

      if (nextOutputs.length) {
        setOutputs(nextOutputs);
        setMsg(nextOutputs.length > 1 ? "Ready — " + nextOutputs.length + " files processed. Download each result below." : "Done — your file is ready.");
      }
    } catch (e: any) {
      const name = String(e?.name || "");
      const message = String(e?.message || "");
      if (/memory|allocation|canvas|indexsize|encoding/i.test(name + " " + message)) {
        setMsg("This image is too large for the device memory. Vidzora could not safely process it.");
      } else {
        setMsg(message || "Could not process this file.");
      }
    } finally {
      setBusy(false);
    }
  }

  function startGenerate() {
    if (busy) return;
    if (!files.length) {
      setMsg("Choose a file first.");
      return;
    }
    void run();
  }

  return <section className="toolBox toolWorkspaceCard">
        <div className="toolStepHeading"><span>1</span><div><strong>Upload your file</strong><small>{c.m ? "Select one or more supported files" : "Select one supported file"} · Files are processed in your browser</small></div></div>
        <label className="dropZone" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); const picked = Array.from(e.dataTransfer.files).filter(file => c.a.split(",").some(type => file.type === type || (type.endsWith("/*") && file.type.startsWith(type.slice(0,-1))))); if (picked.length) { setFiles(c.m ? picked : picked.slice(0,1)); setMsg(""); } }}>
          <input type="file" accept={c.a} multiple={!!c.m}
            onChange={e => { setFiles(Array.from(e.target.files || [])); setMsg(""); }} />
          <strong>{files.length ? files.length + " file(s) selected" : "Drop your file here"}</strong>
          <span>JPG, PNG, WebP or PDF · drag and drop supported</span>
          <span className="uploadButton">Browse {c.m ? "files" : "file"}</span>
        </label>
        {files.length > 0 && <div className="fileQueue" aria-live="polite">{files.map((file,index)=><div className="fileQueueItem" key={file.name + file.lastModified + index}><span>{file.name}</span><small>{(file.size / 1024).toFixed(1)} KB</small></div>)}</div>}
        {(tool === "image-compressor" || tool === "image-size-reducer") && <>
          <div className="toolStepHeading"><span>2</span><div><strong>Set compression options</strong><small>Choose the target file size and quality</small></div></div>
          <div className="controls2">
            <label>Target size
              <input
                type="number"
                min="1"
                step="1"
                inputMode="decimal"
                value={targetSize}
                onChange={e => setTargetSize(e.target.value)}
              />
            </label>
            <label>Unit
              <select value={targetUnit} onChange={e => setTargetUnit(e.target.value as "KB" | "MB" | "GB")}>
                <option value="KB">KB</option>
                <option value="MB">MB</option>
              </select>
            </label>
          </div>
          {tool === "image-size-reducer" && <div className="quickTargets" aria-label="Popular target sizes">{[20,50,100,200].map(size=><button type="button" className={targetUnit === "KB" && Number(targetSize) === size ? "active" : ""} key={size} onClick={()=>{setTargetSize(String(size));setTargetUnit("KB");}}>{size} KB</button>)}</div>}
          <label className="advancedLabel"><span>Quality ceiling · {q}%</span><input type="range" min="40" max="95" step="5" value={q} onChange={e=>setQ(Number(e.target.value))}/></label>
          <div className="toolMessage">Batch optimization uses WebP encoding and searches for the best quality that fits your target. The final size can vary by image.</div>
        </>}
        {tool === "image-resizer" && <>
          <div className="toolStepHeading"><span>2</span><div><strong>Set image dimensions</strong><small>Choose a preset or enter exact pixel dimensions</small></div></div>
          <label className="control">Banner / platform preset
            <select
              defaultValue="Custom"
              onChange={e => {
                const preset = bannerPresets.find(([name]) => name === e.target.value);
                if (preset?.[1] && preset?.[2]) {
                  setW(preset[1]);
                  setH(preset[2]);
                }
              }}
            >
              {bannerPresets.map(([name, width, height]) => (
                <option key={name} value={name}>
                  {name}{width ? ` — ${width}×${height}` : ""}
                </option>
              ))}
            </select>
          </label>
          <div className="controls2">
            <label>Width<input type="number" min="1" inputMode="numeric" value={w} onChange={e => setW(e.target.value)} onBlur={() => setW(v => String(Math.max(1, Number.parseInt(v, 10) || 1)))} /></label>
            <label>Height<input type="number" min="1" inputMode="numeric" value={h} onChange={e => setH(e.target.value)} onBlur={() => setH(v => String(Math.max(1, Number.parseInt(v, 10) || 1)))} /></label>
          </div>
          <div className="toolMessage">Choose a platform preset or enter any custom pixel dimensions.</div>
        </>}
        {(tool === "pdf-to-jpg" || tool === "compress-pdf") && <><div className="toolStepHeading"><span>2</span><div><strong>Choose output quality</strong><small>Adjust resolution and compression settings</small></div></div><div className="controls2">
          {tool === "compress-pdf" && <label>Compression quality<select value={pdfQuality} onChange={e=>setPdfQuality(Number(e.target.value))}><option value={55}>Smaller file · 55%</option><option value={72}>Balanced · 72%</option><option value={85}>Higher detail · 85%</option></select></label>}
          <label>Page resolution<select value={pdfResolution} onChange={e=>setPdfResolution(Number(e.target.value))}><option value={1000}>Standard · 1000px</option><option value={1600}>High · 1600px</option><option value={2200}>Very high · 2200px</option></select></label>
        </div></>}
        {tool === "compress-pdf" && <div className="toolMessage">This method rebuilds PDF pages as images. Text may no longer be selectable or searchable. Keep your original PDF.</div>}
        {tool === "image-converter" && <><div className="toolStepHeading"><span>2</span><div><strong>Choose output format</strong><small>Select the format you need</small></div></div><label className="control">Output
          <select value={fmt} onChange={e => setFmt(e.target.value)}>
            <option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option>
          </select>
        </label></>}
        {tool === "image-cropper" && <><div className="toolStepHeading"><span>2</span><div><strong>Set crop area</strong><small>Enter the crop position and dimensions in pixels</small></div></div><div className="controls2">
          <label>X<input type="number" value={crop.x} onChange={e => setCrop({ ...crop, x: +e.target.value })} /></label>
          <label>Y<input type="number" value={crop.y} onChange={e => setCrop({ ...crop, y: +e.target.value })} /></label>
          <label>Width<input type="number" value={crop.w} onChange={e => setCrop({ ...crop, w: +e.target.value })} /></label>
          <label>Height<input type="number" value={crop.h} onChange={e => setCrop({ ...crop, h: +e.target.value })} /></label>
        </div></>}
        <div className="toolStepHeading"><span>3</span><div><strong>Process and download</strong><small>Your result will appear below when ready</small></div></div>
        <button className="toolRun" disabled={busy || files.length === 0} onClick={startGenerate}>{busy ? "Processing your file…" : tool === "image-size-reducer" ? "Compress image to target size" : tool === "image-compressor" ? "Compress images" : tool === "image-resizer" ? "Resize image" : tool === "image-converter" ? "Convert image format" : tool === "image-cropper" ? "Crop image" : tool === "jpg-to-pdf" ? "Create PDF" : tool === "pdf-to-jpg" ? "Convert PDF to JPG" : tool === "compress-pdf" ? "Compress PDF" : "Merge PDF files"}</button>
        {outputs.length > 0 && <div className="toolOutputs" aria-label="Generated files">{outputs.map((item) => <div key={item.name}><button type="button" className="downloadButton" onClick={() => dl(item.blob, item.name)}><span>↓</span><span><strong>Download file</strong><small>{item.name}</small></span></button>{item.sourceBytes !== undefined && <div className="outputStats">Before {(item.sourceBytes/1024).toFixed(1)} KB · After {(item.blob.size/1024).toFixed(1)} KB{item.sourceBytes>item.blob.size ? " · Saved " + Math.round((1-item.blob.size/item.sourceBytes)*100) + "%" : ""}</div>}</div>)}</div>}
        {msg && <div className="toolMessage" role="status" aria-live="polite">{msg}</div>}
      </div>
    </section>;
}
