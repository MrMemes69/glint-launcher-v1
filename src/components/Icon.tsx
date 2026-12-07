import type { ReactNode } from 'react';

export type IconName = 'play' | 'grid' | 'box' | 'download' | 'settings' | 'plus' | 'chevron' | 'search' | 'close' | 'check' | 'folder' | 'copy' | 'edit' | 'clock' | 'news' | 'book' | 'home' | 'external' | 'sliders' | 'layers' | 'cpu' | 'memory' | 'tag' | 'sort' | 'shield' | 'user' | 'terminal' | 'refresh' | 'save' | 'trash' | 'monitor';

export function IconLabel({ icon, children }: { icon: IconName; children: ReactNode }) {
  return <span className="inline-flex min-w-0 items-center gap-1.5"><Icon name={icon} className="h-3.5 w-3.5 text-current" /><span>{children}</span></span>;
}

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, string> = {
    play: 'm8 4 12 8-12 8Z', grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    box: 'm12 3 9 5v9l-9 5-9-5V8Zm0 19V12M3 8l9 4 9-4',
    download: 'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4',
    settings: 'm9 3-1 3-3 1-2 4 2 2v4l4 3 3-1 3 1 4-3v-4l2-2-2-4-3-1-1-3ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    plus: 'M12 5v14M5 12h14', chevron: 'm9 5 7 7-7 7',
    search: 'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
    close: 'm6 6 12 12M6 18 18 6', check: 'm5 12 4 4L19 6',
    folder: 'M3 6h7l2 3h9v11H3ZM3 9V4h7l2 2h9v3',
    copy: 'M8 8h13v13H8zM16 8V3H3v13h5', edit: 'm14 4 6 6M4 20l5-1L21 7l-6-6L3 13Z',
    clock: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    news: 'M4 3h16v18H4ZM8 7h8M8 11h3v4H8zM14 11h2M14 15h2M8 18h8',
    book: 'M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v15M5 8h4M5 12h4M15 8h4M15 12h4',
    home: 'm3 10 9-7 9 7M5 9v12h14V9M9 21v-7h6v7',
    external: 'M13 5h6v6m0-6-9 9m7 0v5H5V7h5',
    sliders: 'M5 4v4m0 4v8M12 4v9m0 4v3m7-16v2m0 4v10M3 8h4m3 5h4m3-7h4',
    layers: 'm12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5',
    cpu: 'M6 6h12v12H6zM9 9h6v6H9zM9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3',
    memory: 'M3 6h18v11H3zM7 9v4m5-4v4m5-4v4M6 17v3m4-3v3m4-3v3m4-3v3',
    tag: 'M3 3h8l10 10-8 8L3 11Zm4 4h.01',
    sort: 'M4 6h16M4 12h11M4 18h6m6-3 3 3 3-3m-3-5v8',
    shield: 'm12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Zm-4 9 3 3 5-6',
    user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a8 8 0 0 1 16 0v2',
    terminal: 'M3 4h18v16H3Zm4 5 3 3-3 3m6 0h4',
    refresh: 'M20 8a8 8 0 0 0-14-2L3 9m0-6v6h6m-5 7a8 8 0 0 0 14 2l3-3m0 6v-6h-6',
    save: 'M4 3h13l4 4v14H3V3Zm3 0v6h10V3M7 21v-8h10v8',
    trash: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
    monitor: 'M3 4h18v13H3ZM8 21h8m-4-4v4',
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 shrink-0 ${className}`} aria-hidden="true"><path d={paths[name]} /></svg>;
}
