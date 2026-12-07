import { useState } from 'react';
import { Icon, IconLabel } from '../../components/Icon';
import { updates } from '../../data/launcher';
import type { UpdateArticle } from '../../types';

function NewsArtwork() {
  const [failed, setFailed] = useState(false);
  return failed ? <div className="absolute inset-0 flex items-center justify-end bg-gradient-to-br from-[#4d6652] to-[#16291e] pr-12"><Icon name="news" className="h-28 w-28 text-[#c6d6b8]" /></div> : <img src="/images/block-world.jpg" alt="A block-world forest and mountain valley at sunset" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover object-[center_46%]" />;
}

export function Noticeboard({ newsFilter, setNewsFilter, readUpdates, markAllRead, openArticle }: {
  newsFilter: string;
  setNewsFilter: (filter: string) => void;
  readUpdates: string[];
  markAllRead: () => void;
  openArticle: (item: UpdateArticle) => void;
}) {
  return <section className="overview-noticeboard" aria-labelledby="news-heading">
    <div className="notice-heading"><div><h2 id="news-heading">Noticeboard</h2><p>Curated Minecraft updates and launcher notes.</p></div>{updates.some(item => !readUpdates.includes(item.id)) && <button className="flint-action" onClick={markAllRead}><Icon name="check" className="h-4 w-4" /> Mark all as read</button>}</div>
    <div aria-label="Filter updates" className="news-filters">{([{ label: 'All updates', icon: 'layers' }, { label: 'Minecraft', icon: 'box' }, { label: 'Launcher', icon: 'news' }, { label: 'Guides', icon: 'book' }] as const).map(category => <button key={category.label} type="button" aria-pressed={newsFilter === category.label} onClick={() => setNewsFilter(category.label)}><IconLabel icon={category.icon}>{category.label}</IconLabel></button>)}</div>
    <div className={`notice-grid ${newsFilter !== 'All updates' ? 'notice-grid-filtered' : ''}`}>
      {(newsFilter === 'All updates' || newsFilter === 'Minecraft') && <button className="notice-feature" onClick={() => openArticle(updates[0])}>
        <NewsArtwork /><span className="notice-fade" /><span className="notice-feature-copy"><span className="flint-eyebrow">{!readUpdates.includes(updates[0].id) && <span className="flint-dot" />}{updates[0].label} <span className="news-date">{updates[0].date}</span></span><strong>{updates[0].title}</strong><span>{updates[0].summary}</span><span className="notice-read">Read release notes <Icon name="chevron" className="h-4 w-4" /></span></span>
      </button>}
      {newsFilter !== 'Minecraft' && <div className="notice-list">{updates.slice(1).filter(update => newsFilter === 'All updates' || update.category === newsFilter).map(item => <button key={item.id} onClick={() => openArticle(item)} className="notice-item"><span className={`notice-icon ${item.category === 'Guides' ? 'notice-icon-guide' : ''}`}><Icon name={item.category === 'Launcher' ? 'news' : 'book'} /></span><span className="min-w-0 flex-1"><span className="flint-eyebrow">{!readUpdates.includes(item.id) && <span className="flint-dot" />}{item.label}</span><strong>{item.title}</strong><span>{item.summary}</span></span><Icon name="chevron" className="h-4 w-4 text-[#e2be8e]" /></button>)}</div>}
    </div>
  </section>;
}
