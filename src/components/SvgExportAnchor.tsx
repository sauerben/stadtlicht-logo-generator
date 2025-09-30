import { useEffect } from 'react';

export default function SvgExportAnchor({ onReady }: { onReady: (node: SVGSVGElement) => void }) {
  useEffect(() => {
    const root = document.querySelector('.preview-root');
    if (!root) return;
    const pick = () => {
      const svg = root.querySelector('svg');
      if (svg) onReady(svg as SVGSVGElement);
    };
    pick();
    const ob = new MutationObserver(pick);
    ob.observe(root, { childList: true, subtree: true });
    return () => ob.disconnect();
  }, [onReady]);
  return null;
}

