/**
 * Client-side PDF shrinking for the careers CV upload, because Web3Forms rejects
 * attachments over ~1 MB and most real CVs are a text layer plus one oversized image.
 *
 * Two passes, cheapest first:
 *   1. re-save through pdf-lib — drops redundant objects and metadata, keeps the text layer
 *   2. re-render each page to a JPEG and rebuild the file — always gets under the cap, but
 *      the text stops being selectable, so it is only used when pass 1 is not enough
 *
 * Both libraries are imported dynamically: nothing ships to visitors who never attach a file.
 */

export type CompressResult = {
  file: File;
  originalBytes: number;
  bytes: number;
  /** True when the text layer was flattened to images to make the limit. */
  rasterised: boolean;
};

const RENDER_STEPS = [
  { scale: 1.6, quality: 0.72 },
  { scale: 1.3, quality: 0.6 },
  { scale: 1.0, quality: 0.5 },
  { scale: 0.8, quality: 0.4 },
];

const rename = (name: string) => name.replace(/\.pdf$/i, "") + "-compressed.pdf";

const toFile = (bytes: Uint8Array, name: string) =>
  new File([bytes as unknown as BlobPart], name, { type: "application/pdf" });

async function resave(buffer: ArrayBuffer): Promise<Uint8Array> {
  const { PDFDocument } = await import("pdf-lib");
  const doc = await PDFDocument.load(buffer, { updateMetadata: false });
  doc.setTitle("");
  doc.setAuthor("");
  doc.setSubject("");
  doc.setKeywords([]);
  doc.setProducer("");
  doc.setCreator("");
  return doc.save({ useObjectStreams: true });
}

async function rasterise(buffer: ArrayBuffer, limit: number): Promise<Uint8Array | null> {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
  const { PDFDocument } = await import("pdf-lib");

  for (const step of RENDER_STEPS) {
    // pdf.js detaches the buffer it is given, so each attempt gets its own copy
    const task = pdfjs.getDocument({ data: buffer.slice(0) });
    const src = await task.promise;
    const out = await PDFDocument.create();

    for (let n = 1; n <= src.numPages; n++) {
      const page = await src.getPage(n);
      const viewport = page.getViewport({ scale: step.scale });
      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      const context = canvas.getContext("2d");
      if (!context) return null;
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvas, canvasContext: context, viewport }).promise;

      const dataUrl = canvas.toDataURL("image/jpeg", step.quality);
      const image = await out.embedJpg(dataUrl);
      const sheet = out.addPage([image.width, image.height]);
      sheet.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
    }

    await task.destroy();
    const bytes = await out.save({ useObjectStreams: true });
    if (bytes.byteLength <= limit) return bytes;
  }
  return null;
}

/**
 * Returns the smallest version of `file` that fits `limit`, or the best attempt if nothing does.
 * Non-PDF files are handed back untouched — there is no sane way to shrink a .docx in a browser.
 */
export async function compressPdf(file: File, limit: number): Promise<CompressResult> {
  const original = file.size;
  const unchanged: CompressResult = { file, originalBytes: original, bytes: original, rasterised: false };
  if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) return unchanged;

  const buffer = await file.arrayBuffer();

  const saved = await resave(buffer.slice(0));
  if (saved.byteLength <= limit) {
    const out = toFile(saved, saved.byteLength < original ? rename(file.name) : file.name);
    return { file: out, originalBytes: original, bytes: saved.byteLength, rasterised: false };
  }

  const flattened = await rasterise(buffer, limit);
  if (flattened) {
    return {
      file: toFile(flattened, rename(file.name)),
      originalBytes: original,
      bytes: flattened.byteLength,
      rasterised: true,
    };
  }

  // nothing got it under the cap: hand back whichever attempt was smallest
  if (saved.byteLength < original) {
    return { file: toFile(saved, rename(file.name)), originalBytes: original, bytes: saved.byteLength, rasterised: false };
  }
  return unchanged;
}
