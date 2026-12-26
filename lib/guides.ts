export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  updatedAt: string;
  intro: string;
  sections: GuideSection[];
  faqs: [string, string][];
  relatedTools: { label: string; href: string }[];
};

export const guides: Guide[] = [
  {
    slug: "jpg-png-webp-format-guide",
    title: "JPG vs PNG vs WebP: how to choose the right image format",
    description: "Understand image quality, transparency, file size and compatibility before converting JPG, PNG or WebP files.",
    category: "Image basics",
    readTime: "5 min",
    updatedAt: "2026-12-26",
    intro: "The best image format depends on what the image contains and where you plan to use it. A photograph, a logo with a transparent background and a small screenshot do not have the same requirements. Choosing a format before compressing or converting can prevent avoidable quality loss.",
    sections: [
      {
        heading: "JPG: practical for photographs",
        paragraphs: [
          "JPG uses lossy compression. It can make photographs much smaller by simplifying image information that may be difficult to notice at normal viewing size. Repeatedly opening and saving the same JPG at lower quality can introduce visible artefacts, especially around text, edges and fine detail.",
          "JPG does not preserve transparent pixels. If an image has a transparent background, converting it to JPG requires that transparency to be flattened onto a solid background."
        ],
        bullets: [
          "Choose JPG for camera photographs and ordinary photo uploads when the destination accepts it.",
          "Avoid repeatedly recompressing an already compressed image.",
          "Inspect small text, hair, foliage and sharp edges after export."
        ]
      },
      {
        heading: "PNG: useful for transparency and crisp edges",
        paragraphs: [
          "PNG uses lossless compression for the stored pixel data. It is a strong choice for logos, interface screenshots, diagrams and graphics that need transparent backgrounds or sharp edges. A photograph saved as PNG can be much larger than the same photograph saved as JPG because PNG does not discard image detail in the same way.",
          "Changing a JPG into PNG does not restore detail that was lost when the JPG was created. It only changes the file format used to store the current pixels."
        ],
        bullets: [
          "Choose PNG for transparent logos, diagrams and screenshots with fine text.",
          "Keep the PNG original when transparency matters.",
          "Do not expect JPG-to-PNG conversion to improve the source image."
        ]
      },
      {
        heading: "WebP: a modern web-friendly option",
        paragraphs: [
          "WebP supports both lossy and lossless compression and can store transparency. It is often a useful choice for web graphics when the receiving website or form accepts it. However, an upload portal may allow only JPG or PNG, so a smaller WebP file is not automatically the correct file for every application.",
          "Always check the destination's accepted formats before converting. If a form specifically asks for JPG, use JPG even when WebP would produce a smaller file."
        ]
      },
      {
        heading: "A careful conversion workflow",
        paragraphs: [
          "Start with the original image and identify the destination's actual requirements: accepted format, maximum file size and required pixel dimensions. These are separate constraints. A file can be under the size limit but still have the wrong dimensions, or have the right dimensions but be too large.",
          "Use Vidzora's Image Format Converter to change JPG, PNG or WebP format. If the file is too large, use the Image Compressor; if the dimensions are wrong, use the Image Resizer. Make one change at a time so you can see which setting affects the result."
        ],
        bullets: [
          "Keep a copy of the original file.",
          "Check the exported extension and actual file size.",
          "Open the result at normal size and zoom in on important details.",
          "Upload only after confirming the destination accepts the format and dimensions."
        ]
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "Do not choose a format only because it creates the smallest file. Do not convert a transparent logo to JPG unless a solid background is acceptable. Do not assume that changing the extension renames or converts the file correctly. A real conversion must re-encode the image data.",
          "If the result looks blurred, return to the original and try a less aggressive quality setting or a more suitable format."
        ]
      }
    ],
    faqs: [
      ["Does converting JPG to PNG improve quality?", "No. PNG cannot restore details already discarded by JPG compression. It can preserve the current pixels without adding another lossy JPG step."],
      ["Which format supports transparency?", "PNG and WebP support transparency. JPG does not."],
      ["Is WebP accepted by every form?", "No. Check the destination's accepted formats before uploading."],
      ["Should I resize or compress first?", "If the pixel dimensions are far larger than needed, resize first. Then compress only as much as needed to meet the file-size requirement."]
    ],
    relatedTools: [
      { label: "Image Format Converter", href: "/tools/image-converter" },
      { label: "Image Compressor", href: "/tools/image-compressor" },
      { label: "Image Resizer", href: "/tools/image-resizer" }
    ]
  },
  {
    slug: "pdf-compression-quality-guide",
    title: "How to reduce PDF size without losing important document detail",
    description: "Learn what PDF compression changes, why scanned PDFs behave differently and what to check before using a compressed file.",
    category: "PDF workflow",
    readTime: "6 min",
    updatedAt: "2026-12-26",
    intro: "PDF compression is not one single operation. A PDF may contain selectable text, vector graphics, scanned page images, embedded fonts, annotations and form fields. The right approach depends on which of these elements make up the document.",
    sections: [
      {
        heading: "First identify what makes the PDF large",
        paragraphs: [
          "A PDF made from digital text can be relatively small even when it contains many pages. A scanned PDF may contain a large image for every page, so image resolution and JPEG quality can dominate the file size. Large photographs, duplicated images and embedded resources can also increase the size.",
          "If you can select and copy text from a page, it may contain a text layer. If each page behaves like one picture, it may be image-based. This simple check helps you understand the trade-off before compressing."
        ]
      },
      {
        heading: "What Vidzora's PDF compressor actually does",
        paragraphs: [
          "Vidzora's current PDF compression workflow renders each page in the browser, creates JPEG page images using the selected quality and resolution, then builds a new PDF from those images. If the rebuilt file is not smaller than the original, the tool keeps the original file instead.",
          "Because the pages are rebuilt as images, the output may no longer have selectable or searchable text. Interactive form fields, links, annotations, bookmarks, accessibility structure and digital signatures may not be preserved. This is an image-based size-reduction workflow, not a lossless optimization of every internal PDF object."
        ],
        bullets: [
          "Use it for scanned pages or documents where a flattened image-based copy is acceptable.",
          "Do not use it as a replacement for the original signed, fillable or archival PDF.",
          "Keep the original file so you can return to it if the output is not suitable."
        ]
      },
      {
        heading: "Balance resolution and readability",
        paragraphs: [
          "Lower image quality or resolution can reduce file size, but it can also soften small print, stamps, signatures, tables and fine lines. A document that looks clear on a phone may be difficult to read when printed or enlarged.",
          "For text-heavy scans, start with a higher resolution and inspect the smallest text. For photographs or pages with large images, a lower setting may be acceptable. There is no universal setting that works for every source."
        ]
      },
      {
        heading: "A safe document-check routine",
        paragraphs: [
          "Before processing, confirm whether the PDF is digitally signed, fillable, searchable or needed as an official record. If any of those properties matter, do not replace the original with a rasterized copy. After processing, compare page count, orientation, margins, legibility and file size.",
          "Open the output on the device and application that will be used to submit or print it. If the receiving portal has a maximum file size, check the actual downloaded file rather than relying on an estimated percentage."
        ],
        bullets: [
          "Keep the original PDF unchanged.",
          "Check the first, middle and last pages, not only the preview thumbnail.",
          "Zoom in on small text, stamps, signatures and table borders.",
          "Confirm that the destination accepts image-based PDFs."
        ]
      }
    ],
    faqs: [
      ["Will PDF compression always make a file smaller?", "No. If the rebuilt file is not smaller, Vidzora keeps the original and displays a message."],
      ["Will text remain selectable after compression?", "Not necessarily. The current workflow rebuilds pages as images, so text may no longer be selectable or searchable."],
      ["Can I compress a digitally signed PDF?", "Do not rely on a modified copy of a digitally signed document. Any change can invalidate a digital signature. Keep the signed original and follow the receiving authority's instructions."],
      ["What if the output is blurry?", "Return to the original and use a higher resolution or quality setting, or do not compress the document if the file-size limit allows it."]
    ],
    relatedTools: [
      { label: "Compress PDF", href: "/tools/compress-pdf" },
      { label: "PDF to JPG", href: "/tools/pdf-to-jpg" },
      { label: "Merge PDF", href: "/tools/merge-pdf" }
    ]
  },
  {
    slug: "merge-pdf-order-and-checklist",
    title: "How to merge PDF files in the correct order",
    description: "Prepare multiple PDFs, set a reliable page sequence and check the combined document before sharing or submitting it.",
    category: "PDF workflow",
    readTime: "5 min",
    updatedAt: "2026-12-26",
    intro: "Merging PDFs is useful when a form, supporting documents and attachments need to be shared as one file. The important part is not only combining files; it is keeping the page order, orientation and contents easy to review.",
    sections: [
      {
        heading: "Prepare the source files first",
        paragraphs: [
          "Give each file a clear name before selecting it. A simple naming pattern such as 01-application, 02-identity, 03-address and 04-attachment can help you keep track of the intended sequence. Remove duplicate or unrelated pages before merging.",
          "Check whether any file is password-protected, digitally signed, fillable or contains annotations. Some PDF properties may not behave the same way after a merge, so keep the original files."
        ]
      },
      {
        heading: "Select files in the required order",
        paragraphs: [
          "Vidzora merges the selected PDF files in the order you provide. Choose the first document, then the next attachment, and continue until the sequence is complete. Do not assume that the tool will sort filenames or identify the correct order automatically.",
          "If the receiving organisation gives a specific sequence, follow that sequence rather than using a general template."
        ],
        bullets: [
          "Put the main application or cover page first when required.",
          "Keep related supporting documents together.",
          "Place appendices and extra pages after the main documents if the instructions allow it."
        ]
      },
      {
        heading: "Review the merged document",
        paragraphs: [
          "After downloading, open the combined PDF and scroll through the entire file. Confirm that all expected pages are present, none are duplicated, and portrait or landscape pages are readable. Check that pages are not blank or unexpectedly rotated.",
          "If the merged file is too large for the destination, check its size and the destination's rules. Do not automatically compress it: Vidzora's PDF compression workflow converts pages to images and may remove selectable text or interactive features."
        ]
      },
      {
        heading: "Privacy and document handling",
        paragraphs: [
          "The merge workflow runs in the browser, but your browser, extensions, device and network still matter. Avoid processing confidential documents on a shared or untrusted device. Do not upload files to any third-party service unless you understand its privacy practices.",
          "Keep a local copy of every source file and the final combined PDF until the receiving organisation confirms that the submission is complete."
        ]
      }
    ],
    faqs: [
      ["Does the order of selection matter?", "Yes. The files are combined in the order you select them. Review the final page sequence before sharing."],
      ["Can I merge scanned PDFs?", "Yes, supported PDFs can be combined. Check the output for page order, orientation and readability."],
      ["Will a merged PDF keep every form field or bookmark?", "Do not assume all interactive features or document structures will be preserved. Keep the original PDFs and verify the output."],
      ["Should I compress the merged file?", "Only if the destination has a file-size limit and the document can safely be flattened. The current compressor may convert pages to images."]
    ],
    relatedTools: [
      { label: "Merge PDF", href: "/tools/merge-pdf" },
      { label: "JPG to PDF", href: "/tools/jpg-to-pdf" },
      { label: "Compress PDF", href: "/tools/compress-pdf" }
    ]
  },
  {
    slug: "extract-video-frame-guide",
    title: "How to extract a clear frame from a video",
    description: "Choose a timestamp, understand frame quality and save a useful JPG or PNG still from a browser-supported video.",
    category: "Video workflow",
    readTime: "5 min",
    updatedAt: "2026-12-26",
    intro: "A video frame can be useful as a thumbnail, reference image or visual record. The clearest result comes from choosing a suitable moment and checking the output dimensions and format, not simply capturing the first frame.",
    sections: [
      {
        heading: "Choose the right moment",
        paragraphs: [
          "Play the video and note the time where the subject is visible, the camera is steady and motion blur is limited. If the frame is part of a fast movement, try a nearby timestamp. A few tenths of a second can make a noticeable difference.",
          "Use the exact timestamp field in Vidzora's Video Frame Extractor when you need a specific moment. The browser must be able to seek to that point in the source video; some damaged or unusual files may not seek reliably."
        ]
      },
      {
        heading: "Understand the output size",
        paragraphs: [
          "The extracted image is based on the video's displayed frame. Vidzora limits the longest output side to 2,560 pixels, so very large source frames may be scaled down. The JPG option uses lossy compression; PNG is useful when you prefer a lossless image output, although the file may be larger.",
          "A still image cannot recover detail that was not present in the source video. If the original video is low resolution or blurred, choosing a different output format will not restore missing detail."
        ]
      },
      {
        heading: "A practical extraction workflow",
        paragraphs: [
          "Choose a video file that your browser can play, wait for its metadata to load, enter the timestamp and create the frame. Open the downloaded image and inspect the subject, edges and text before using it. If you need a quick representative image rather than an exact moment, use the Video Thumbnail Maker, which selects a point automatically."
        ],
        bullets: [
          "Keep the original video unchanged.",
          "Choose a timestamp away from scene cuts or motion blur.",
          "Use PNG for a lossless still when file size is not the priority.",
          "Use JPG for a smaller photographic still when the destination accepts JPG."
        ]
      },
      {
        heading: "Browser and file limitations",
        paragraphs: [
          "Video decoding depends on browser and device support for the codec inside the file, not only the filename extension. A file can end in MP4 but still use a codec that a particular browser cannot decode. Large files may also need more memory and processing time.",
          "If the video does not load, try a browser-supported export of the source file or a smaller copy. The tool processes the selected video in the browser and does not need a public video URL."
        ]
      }
    ],
    faqs: [
      ["Which image formats can I download?", "The frame extractor offers JPG and PNG output."],
      ["Can I extract a frame at an exact time?", "Yes. Enter the timestamp and let the browser seek to that position before creating the image."],
      ["Why does a video fail to load?", "The browser may not support the codec, the file may be damaged, or the device may not have enough memory."],
      ["Will PNG make a blurry frame sharper?", "No. PNG changes how the pixels are stored; it cannot restore detail missing from the source video."]
    ],
    relatedTools: [
      { label: "Video Frame Extractor", href: "/tools/video-frame-extractor" },
      { label: "Video Thumbnail Maker", href: "/tools/video-thumbnail-maker" },
      { label: "Video Metadata Viewer", href: "/tools/video-metadata-viewer" }
    ]
  },
  {
    slug: "video-to-gif-size-quality-guide",
    title: "How to make a smaller, smoother video GIF",
    description: "Balance clip length, frame rate, width and colour count when turning a short video clip into an animated GIF.",
    category: "Video workflow",
    readTime: "6 min",
    updatedAt: "2026-12-26",
    intro: "GIFs are useful for short looping demonstrations and reactions, but they are not an efficient replacement for every video. A GIF stores a sequence of images and uses a limited colour palette, so clip length, frame rate, dimensions and colours all affect the result.",
    sections: [
      {
        heading: "Start with a short clip",
        paragraphs: [
          "Choose only the section that communicates the action. Vidzora's GIF creator accepts a source video up to 500 MB and limits the selected range to 12 seconds and 180 frames. A shorter clip is usually easier to share and quicker to encode.",
          "Remove pauses at the beginning and end. A focused two- or three-second loop can communicate an action more clearly than a long clip."
        ]
      },
      {
        heading: "Set frame rate and width deliberately",
        paragraphs: [
          "Frame rate controls how many images are captured each second. A higher FPS can make movement look smoother, but it creates more frames and usually increases file size and processing time. A lower FPS can be sufficient for a slow demonstration or a simple screen recording.",
          "Output width affects every frame. A 240-pixel-wide GIF is often enough for a small preview; a wider output can preserve more detail but requires more data. Vidzora offers widths from 240 to 720 pixels."
        ],
        bullets: [
          "Use fewer frames for slow movement or a simple instruction.",
          "Use a wider output only when viewers need the extra detail.",
          "Keep the clip short when the file must load quickly on mobile."
        ]
      },
      {
        heading: "Understand the colour palette",
        paragraphs: [
          "GIF supports a palette of up to 256 colours per frame. Vidzora offers 64, 128 and 256 colour settings. Fewer colours can reduce size but may create banding in gradients or rough edges around detailed subjects. More colours can preserve appearance better but may increase the file size.",
          "Preview the result at the size where it will be displayed. A GIF that looks acceptable at full size may look different when scaled down by a messaging app or website."
        ]
      },
      {
        heading: "When MP4 or WebM is a better choice",
        paragraphs: [
          "If you need long clips, sound, photographic quality or a small file, a video format is usually more suitable than GIF. GIF has no audio and is often larger than a comparable modern video. Use GIF when broad, simple looping playback is the goal; use a video file when quality, sound or duration matters."
        ]
      },
      {
        heading: "A reliable export checklist",
        paragraphs: [
          "Choose the start and end times, set FPS, width, colour count and loop behaviour, then create the GIF. Wait for the encoder to finish and preview the downloaded result. If the output is too large, shorten the range first, then reduce FPS or width. If the result looks rough, increase the colour count or output width and compare again."
        ],
        bullets: [
          "Keep the source video in case you need to create another version.",
          "Check the total frame count before encoding.",
          "Preview the animation on a phone as well as a desktop.",
          "Use a video format instead when sound or long duration is required."
        ]
      }
    ],
    faqs: [
      ["What is the maximum clip length?", "The current Vidzora GIF creator limits the selected range to 12 seconds and 180 frames."],
      ["Does a GIF contain audio?", "No. GIF is an image animation format and does not carry the video's audio track."],
      ["Why is my GIF file large?", "Longer clips, more frames, wider dimensions and larger colour palettes can all increase file size."],
      ["Which colour setting should I choose?", "Start with 128 colours as a balance, then compare 64 for smaller output or 256 when colour detail matters."]
    ],
    relatedTools: [
      { label: "Video to GIF Creator", href: "/tools/video-to-gif" },
      { label: "Video Frame Extractor", href: "/tools/video-frame-extractor" },
      { label: "Video Metadata Viewer", href: "/tools/video-metadata-viewer" }
    ]
  },
  {
    slug: "understand-video-metadata",
    title: "How to read video file details before editing or sharing",
    description: "Understand video duration, dimensions, file size, media type and why some codec details are not available in every browser.",
    category: "Video basics",
    readTime: "4 min",
    updatedAt: "2026-12-26",
    intro: "Video metadata helps you understand a file before editing, uploading or sharing it. A few basic fields can explain why a video is too large, has the wrong dimensions or does not play in a particular browser.",
    sections: [
      {
        heading: "File size and duration",
        paragraphs: [
          "File size describes how much storage the video uses. Duration tells you how long it plays. Neither value alone tells you the visual quality: a short high-bitrate video can be larger than a longer video encoded efficiently.",
          "If a website sets a maximum upload size, compare the actual file size with that limit. Do not estimate from the duration alone."
        ]
      },
      {
        heading: "Width, height and aspect ratio",
        paragraphs: [
          "Video dimensions are measured in pixels. A 1920 by 1080 file has a 16:9 landscape frame; a 1080 by 1920 file is portrait. The aspect ratio affects how the video fits a player or social post. Resizing or cropping may be needed when the destination expects a different shape.",
          "A larger pixel count does not guarantee a sharper-looking video if the source was already blurred or heavily compressed."
        ]
      },
      {
        heading: "Media type and codec support",
        paragraphs: [
          "A file extension such as MP4 or WebM is a container label. The actual video and audio codecs inside the container determine which browsers and devices can play it. Two files with the same extension may use different codecs and behave differently.",
          "A browser-based metadata viewer can report the file's media type and playback properties, but it may not expose every codec, bitrate, colour profile or frame-rate detail. Use a dedicated media inspection application when those exact technical fields are required."
        ]
      },
      {
        heading: "Use metadata to choose the next step",
        paragraphs: [
          "If the dimensions are much larger than the destination needs, prepare a resized version. If the file size exceeds an upload limit, use an appropriate video export or compression workflow. If you only need a still image, extract a frame rather than uploading the whole video.",
          "Keep the original file and check the output on the target device. Metadata is a diagnostic aid, not a guarantee that a file will be accepted by every platform."
        ]
      }
    ],
    faqs: [
      ["Does the file extension tell me the exact codec?", "No. An extension usually identifies the container, not every codec or encoding setting inside it."],
      ["Why might frame rate be missing?", "Some browsers do not expose a reliable frame-rate value for every file. A dedicated media inspector may be needed for exact codec and frame-rate details."],
      ["Does a larger resolution always mean better quality?", "No. Source quality, bitrate, focus and compression also affect how clear a video looks."],
      ["Can I check metadata without uploading the file?", "Vidzora's metadata tool reads the selected local file in the browser."]
    ],
    relatedTools: [
      { label: "Video Metadata Viewer", href: "/tools/video-metadata-viewer" },
      { label: "Video Frame Extractor", href: "/tools/video-frame-extractor" },
      { label: "Video to GIF Creator", href: "/tools/video-to-gif" }
    ]
  }
];
