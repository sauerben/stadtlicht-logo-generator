export function downloadDataUrl(dataUrl, filename = "logo.png") {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function exportSvgAsPng(svgElement, options = {}) {
  return new Promise((resolve, reject) => {
    try {
      const {
        width = 1024,
        height = 1024,
        scale = 1,
        filename = "logo.png",
        background = "#ffffff",
      } = options;
      const clone = svgElement.cloneNode(true);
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
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/png");
        downloadDataUrl(dataUrl, filename);
        resolve(dataUrl);
      };
      img.onerror = (e) => reject(e);
      img.src = image64;
    } catch (e) {
      reject(e);
    }
  });
}
