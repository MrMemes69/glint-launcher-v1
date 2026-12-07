import { Noticeboard } from './Noticeboard';
import { SelectedInstanceBanner } from './SelectedInstanceBanner';
import type { Instance, UpdateArticle } from '../../types';

export function HomePage({ selected, launchMemory, newsFilter, setNewsFilter, readUpdates, markAllRead, openArticle, openEditor }: {
  selected: Instance;
  launchMemory: number;
  newsFilter: string;
  setNewsFilter: (filter: string) => void;
  readUpdates: string[];
  markAllRead: () => void;
  openArticle: (item: UpdateArticle) => void;
  openEditor: (id: string, tab: string) => void;
}) {
  return <div className="workspace-content">
    <h1 className="sr-only">Home</h1>
    <SelectedInstanceBanner selected={selected} launchMemory={launchMemory} openEditor={openEditor} />
    <Noticeboard newsFilter={newsFilter} setNewsFilter={setNewsFilter} readUpdates={readUpdates} markAllRead={markAllRead} openArticle={openArticle} />
  </div>;
}
