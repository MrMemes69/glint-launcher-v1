import { Icon } from '../components/Icon';
import { launcherPages } from '../data/launcher';

export function LauncherSidebar({ view, instanceCount, navigate, create, openAccount }: {
  view: string;
  instanceCount: number;
  navigate: (page: string) => void;
  create: () => void;
  openAccount: () => void;
}) {
  return <aside className="flint-sidebar">
    <button className="flint-brand" aria-label="Flint home" title="Back to home" onClick={() => navigate('Play')}><span className="brand-mark"><svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0" aria-hidden="true"><path fill="#e4bd85" d="m13 1 6 7-3 4 5 5-9 6-9-6 4-7 3 3Z" /><path fill="#a47e50" d="m12 7 2 4-3 6 5 1-4 3-6-5 3-3 1 2Z" /></svg></span><span><strong>flint<span className="text-[#e4bd85]">.</span></strong></span></button>
    <nav aria-label="Launcher navigation" className="flint-navigation">
      {launcherPages.map((page, index) => <button key={page.id} onClick={() => navigate(page.id)} aria-label={page.title} aria-current={view === page.id ? 'page' : undefined} title={`${page.title} · Alt+${index < 4 ? index + 1 : ','}`}><Icon name={page.icon} className="h-[17px] w-[17px]" /><span>{page.title}</span>{page.id === 'Instances' && <small>{instanceCount}</small>}</button>)}
    </nav>
    <button onClick={create} className="flint-new" title="New instance" aria-label="New instance"><Icon name="plus" className="h-4 w-4" /><span>New instance</span></button>
    <div className="sidebar-spacer" />
    <button className="flint-profile" onClick={openAccount} aria-label="Steve, local profile" title="Steve · Local profile"><span className="profile-avatar">S</span><span><strong>Steve</strong><small>Local profile</small></span><Icon name="chevron" className="h-3.5 w-3.5" /></button>
  </aside>;
}
