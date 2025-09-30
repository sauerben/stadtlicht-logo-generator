export function downloadDataUrl(dataUrl: string, filename = "logo.png") {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

type ExportOpts = {
  width?: number;
  height?: number;
  scale?: number;
  filename?: string;
  background?: string | null; // null -> transparent
};

export function exportSvgAsPng(
  svgElement: SVGSVGElement,
  options: ExportOpts = {}
) {
  return new Promise<string>((resolve, reject) => {
    try {
      const {
        width = 2048 * 2,
        height = 2048 * 2,
        scale = 1,
        filename = "logo.png",
        background = null,
      } = options;
      const clone = svgElement.cloneNode(true) as SVGSVGElement;
      clone.setAttribute("width", String(width));
      clone.setAttribute("height", String(height));
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      const svg = new XMLSerializer().serializeToString(clone);
      const svg64 = btoa(unescape(encodeURIComponent(svg)));
      const image64 = `data:image/svg+xml;base64,${svg64}`;
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = width * scale;
        canvas.height = height * scale;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("2D context unavailable"));
          return;
        }
        if (background) {
          ctx.fillStyle = background;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height); // transparent
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/png");
        downloadDataUrl(dataUrl, filename);
        resolve(dataUrl);
      };
      img.onerror = (e) => reject(e);
      img.src = image64;
    } catch (e) {
      reject(e as Error);
    }
  });
}
