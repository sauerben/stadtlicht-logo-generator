import React, { useEffect, useRef, useState } from 'react';

type Props = {
  onExport: (scale: number) => void;
};

export default function DownloadButton({ onExport }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const handle = (scale: number) => {
    onExport(scale);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative inline-flex">
      <button
        className="px-3 py-2 rounded-l bg-sky-500 text-white font-medium hover:bg-sky-600"
        onClick={() => handle(1)}
        title="PNG herunterladen"
      >
        PNG herunterladen
      </button>
      <button
        className="px-2 py-2 rounded-r bg-sky-500 text-white border-l border-sky-600 hover:bg-sky-600"
        aria-label="Größe auswählen"
        onClick={(e) => { e.stopPropagation(); setOpen((v) => !v); }}
      >
        ▾
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 w-36 rounded-md border border-slate-200 bg-white text-slate-900 shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
          <MenuItem onClick={() => handle(2)}>Als 2× PNG</MenuItem>
          <MenuItem onClick={() => handle(4)}>Als 4× PNG</MenuItem>
          <MenuItem onClick={() => handle(8)}>Als 8× PNG</MenuItem>
        </div>
      )}
    </div>
  );
}

function MenuItem({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full text-left px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700">
      {children}
    </button>
  );
}

