import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from './Icon';
import { button } from '../styles';

export function Modal({ title, children, close, wide = false, footer }: { title: string; children: ReactNode; close: () => void; wide?: boolean; footer?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    root.current?.focus();
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); closeRef.current(); }
      if (e.key !== 'Tab') return;
      const elements = root.current?.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href]');
      if (!elements?.length) return;
      const first = elements[0], last = elements[elements.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === root.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); previous?.focus(); };
  }, []);
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-5 backdrop-blur-md" onMouseDown={e => { if (e.target === e.currentTarget) close(); }}>
    <div ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="modal-title" className={`flex max-h-[90dvh] w-full min-h-0 flex-col ${wide ? 'max-w-4xl' : 'max-w-md'} overflow-hidden rounded-2xl border border-white/15 bg-[#2b2d2c] text-stone-100 shadow-2xl outline-none`}>
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-5 py-2.5"><h2 id="modal-title" className="min-w-0 break-words text-lg font-semibold">{title}</h2><button onClick={close} aria-label="Close dialog" className={`${button} shrink-0 hover:bg-white/10`}><Icon name="close" /></button></div>
      <div className="min-h-0 overflow-y-auto p-6">{children}</div>
      {footer && <div className="relative z-10 shrink-0 border-t border-white/10 bg-[#262b23] px-5 py-3 shadow-[0_-8px_24px_#0003]">{footer}</div>}
    </div>
  </div>;
}
