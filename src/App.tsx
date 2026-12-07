import { useEffect, useRef, useState } from 'react';
import { BlockIcon } from './components/BlockIcon';
import { Icon } from './components/Icon';
import { Modal } from './components/Modal';
import { InstanceEditor } from './features/instances/InstanceEditor';
import { PackDetails } from './features/modpacks/PackDetails';
import type { PackSelection } from './features/modpacks/types';
import { defaultInstances, launcherPages, preferenceDefaults, updates } from './data/launcher';
import { ActivityPage } from './pages/Activity/ActivityPage';
import { HomePage } from './pages/Home/HomePage';
import { InstancesPage } from './pages/Instances/InstancesPage';
import { ModpacksPage } from './pages/Modpacks/ModpacksPage';
import { SettingsPage } from './pages/Settings/SettingsPage';
import { LaunchDock } from './layout/LaunchDock';
import { LauncherSidebar } from './layout/LauncherSidebar';
import { button, memoryLabel } from './styles';
import type { Activity, Instance, UpdateArticle } from './types';
import { readLocal } from './utils/storage';

export default function App() {
  const [view, setView] = useState(() => {
    const saved = readLocal('flint-preferences', preferenceDefaults);
    const page = String(saved.startPage || 'Play');
    return launcherPages.some(item => item.id === page) ? page : 'Play';
  });
  const [preferences, setPreferences] = useState<Record<string, string | boolean>>(() => ({ ...preferenceDefaults, ...readLocal('flint-preferences', {}) }));
  const [instances, setInstances] = useState<Instance[]>(() => readLocal('flint-instances', defaultInstances));
  const [selectedId, setSelectedId] = useState(() => readLocal('flint-selected-instance', 'vanilla'));
  const [memory, setMemory] = useState(() => readLocal('flint-memory', 4));
  const [checks, setChecks] = useState(() => readLocal('flint-checks', true));
  const [search, setSearch] = useState('');
  const [libraryGroup, setLibraryGroup] = useState('All');
  const [libraryLoader, setLibraryLoader] = useState('All');
  const [librarySort, setLibrarySort] = useState('name');
  const [modal, setModal] = useState<'create' | 'edit' | 'launch' | 'account' | null>(null);
  const [selectedPack, setSelectedPack] = useState<PackSelection | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editorTab, setEditorTab] = useState('General');
  const [notice, setNotice] = useState('');
  const [logs, setLogs] = useState<Activity[]>([]);
  const workspace = useRef<HTMLElement>(null);
  const pageTitle = launcherPages.find(page => page.id === view)?.title ?? 'Home';
  const [newsFilter, setNewsFilter] = useState('All updates');
  const [article, setArticle] = useState<UpdateArticle | null>(null);
  const [readUpdates, setReadUpdates] = useState<string[]>(() => readLocal('flint-read-updates', []));
  const selected = instances.find(i => i.id === selectedId) || instances[0];
  const launchMemory = selected.memory ?? memory;

  function openArticle(item: UpdateArticle) {
    setArticle(item);
    const next = readUpdates.includes(item.id) ? readUpdates : [...readUpdates, item.id];
    setReadUpdates(next);
    try { localStorage.setItem('flint-read-updates', JSON.stringify(next)); } catch { /* Reading still works without storage. */ }
  }
  function exportConfig() {
    const blob = new Blob([JSON.stringify({ application: 'Flint', version: '0.2.0', instances, preferences, memory, checks }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'flint-configuration.json'; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice('Your settings are ready to download. No sign-in details are included.');
  }
  function record(name: string, detail: string, icon: Activity['icon']) {
    setLogs(previous => [{ id: crypto.randomUUID(), name, detail, icon, time: new Date().toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) }, ...previous].slice(0, 50));
  }
  function duplicate(source: Instance) {
    let name = `${source.name} (copy)`, suffix = 2;
    while (instances.some(i => i.name.toLowerCase() === name.toLowerCase())) name = `${source.name} (copy ${suffix++})`;
    const copy = { ...source, id: crypto.randomUUID(), name, last: 'Not played yet' };
    setInstances([...instances, copy]); setNotice(`Made a copy: “${name}”. Your play selection hasn’t changed.`);
    record(name, `Copied settings from ${source.name}`, 'copy');
  }
  function create() { setEditingId(null); setEditorTab('General'); setModal('create'); }
  function openEditor(id: string, tab = 'General') { setEditingId(id); setEditorTab(tab); setModal('edit'); }
  function markAllRead() {
    const next = updates.map(update => update.id);
    setReadUpdates(next);
    try { localStorage.setItem('flint-read-updates', JSON.stringify(next)); } catch { /* Session state remains available. */ }
  }
  const navigate = (next: string) => setView(next);
  const visible = instances
    .filter(i => `${i.name} ${i.group} ${i.tags || ''} ${i.loader} ${i.version}`.toLowerCase().includes(search.trim().toLowerCase()) && (libraryGroup === 'All' || i.group === libraryGroup) && (libraryLoader === 'All' || i.loader === libraryLoader))
    .sort((a, b) => librarySort === 'version' ? b.version.localeCompare(a.version, undefined, { numeric: true }) || a.name.localeCompare(b.name) : librarySort === 'memory' ? (b.memory ?? memory) - (a.memory ?? memory) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name));

  useEffect(() => { try { localStorage.setItem('flint-selected-instance', JSON.stringify(selected.id)); } catch { /* Selection still works within the current session. */ } }, [selected.id]);
  useEffect(() => { try { localStorage.setItem('flint-preferences', JSON.stringify(preferences)); } catch { setNotice('Preferences will last for this session only.'); } }, [preferences]);
  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if (modal || article || selectedPack || !event.altKey || !['1', '2', '3', '4', ','].includes(event.key)) return;
      event.preventDefault();
      setView(event.key === ',' ? 'Settings' : ['Play', 'Instances', 'Modpacks', 'Activity'][Number(event.key) - 1]);
    };
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [modal, article, selectedPack]);
  useEffect(() => { workspace.current?.scrollTo(0, 0); }, [view]);
  useEffect(() => {
    try {
      localStorage.setItem('flint-instances', JSON.stringify(instances));
      localStorage.setItem('flint-memory', JSON.stringify(memory));
      localStorage.setItem('flint-checks', JSON.stringify(checks));
    } catch { setNotice('Local storage unavailable. Changes will last for this session.'); }
  }, [instances, memory, checks]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 4500); return () => clearTimeout(timer); }, [notice]);

  return <div className={`flint-shell ${preferences.reducedMotion ? '[&_*]:!transition-none [&_*]:!animate-none' : ''}`}>
    <LauncherSidebar view={view} instanceCount={instances.length} navigate={navigate} create={create} openAccount={() => setModal('account')} />
    <div className="flint-workspace">
      <main ref={workspace} className="workspace-scroll" aria-label={pageTitle}>
        <div hidden={view !== 'Modpacks'}>
          <ModpacksPage active={view === 'Modpacks'} openPack={setSelectedPack} />
        </div>
        {view === 'Play' && <HomePage selected={selected} launchMemory={launchMemory} newsFilter={newsFilter} setNewsFilter={setNewsFilter} readUpdates={readUpdates} markAllRead={markAllRead} openArticle={openArticle} openEditor={openEditor} />}
        {view === 'Instances' && <InstancesPage instances={instances} visible={visible} selectedId={selected.id} memory={memory} search={search} setSearch={setSearch} libraryGroup={libraryGroup} setLibraryGroup={setLibraryGroup} libraryLoader={libraryLoader} setLibraryLoader={setLibraryLoader} librarySort={librarySort} setLibrarySort={setLibrarySort} clearFilters={() => { setSearch(''); setLibraryGroup('All'); setLibraryLoader('All'); }} openEditor={openEditor} duplicate={duplicate} />}
        {view === 'Activity' && <ActivityPage logs={logs} browseModpacks={() => navigate('Modpacks')} />}
        {view === 'Settings' && <SettingsPage preferences={preferences} updatePreference={(key, value) => setPreferences(previous => ({ ...previous, [key]: value }))} memory={memory} setMemory={setMemory} checks={checks} setChecks={setChecks} openAccount={() => setModal('account')} exportConfig={exportConfig} resetPreferences={() => { setPreferences({ ...preferenceDefaults }); setMemory(4); setChecks(true); setNotice('Launcher preferences reset. Your instances were kept.'); }} />}
      </main>
      <LaunchDock instances={instances} selected={selected} launchMemory={launchMemory} changeInstance={setSelectedId} manageInstances={() => navigate('Instances')} editInstance={() => openEditor(selected.id)} previewLaunch={() => setModal('launch')} />
    </div>
    {notice && <div role="status" className="flint-toast"><Icon name="check" className="h-4 w-4" />{notice}</div>}
    {selectedPack && <Modal title={selectedPack.pack.title} close={() => setSelectedPack(null)}><PackDetails selection={selectedPack} downloaded={(name, file) => record(name, `Sent ${file} to browser downloads`, 'download')} /></Modal>}
    {article && <Modal title={article.title} close={() => setArticle(null)}><div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#e5c69b]"><span>{article.label}</span><span className="text-stone-300">· {article.date}</span></div><div className="space-y-4">{article.paragraphs.map(paragraph => <p key={paragraph} className="text-sm leading-6 text-stone-200">{paragraph}</p>)}</div>{article.link ? <a href={article.link} target="_blank" rel="noreferrer" className={`${button} mt-6 w-full bg-[#dfbf8f] text-[#2c3025]`}>Official Minecraft release notes<Icon name="chevron" className="h-4 w-4" /></a> : <button onClick={() => { const next = article.category === 'Guides' ? 'Settings' : 'Instances'; setArticle(null); navigate(next); }} className={`${button} mt-6 w-full bg-[#dfbf8f] text-[#2c3025]`}>{article.category === 'Guides' ? 'Open memory settings' : 'Manage instances'}<Icon name="chevron" className="h-4 w-4" /></button>}</Modal>}
    {(modal === 'create' || modal === 'edit') && <InstanceEditor initial={modal === 'edit' ? instances.find(i => i.id === editingId) : undefined} startTab={editorTab} instances={instances} globalMemory={memory} close={() => setModal(null)} save={item => {
      setInstances(modal === 'edit' ? instances.map(i => i.id === item.id ? item : i) : [...instances, item]);
      setModal(null); setNotice('All saved. Your play selection hasn’t changed.');
      record(item.name, modal === 'edit' ? 'Saved your changes' : 'Created a new instance', modal === 'edit' ? 'edit' : 'plus');
    }} />}
    {modal === 'launch' && <Modal title="A quick note before you play" close={() => setModal(null)}><div className="flex items-center gap-4 rounded-xl bg-black/15 p-4"><BlockIcon kind={selected.kind} /><div><p className="text-base font-semibold">{selected.name}</p><p className="mt-1 text-sm text-stone-300">{selected.loader} {selected.version}</p></div></div>{checks && <div className="my-5 space-y-3">{['Your instance settings are saved', `${memoryLabel(launchMemory)} RAM selected`].map(text => <p key={text} className="flex items-center gap-2 text-sm text-stone-200"><Icon name="check" className="h-4 w-4 text-[#c5d8a8]" />{text}</p>)}</div>}<p className="my-5 text-sm leading-6 text-stone-300">You’re trying Flint in your browser, so we can’t start Minecraft here. Playing needs a desktop launcher with Java and Microsoft sign-in. No game has started.</p><button onClick={() => setModal(null)} className={`${button} w-full bg-[#b8d49b] text-[#25351e]`}>Got it, back to Flint</button></Modal>}
    {modal === 'account' && <Modal title="Hello, Steve." close={() => setModal(null)}><p className="text-base font-semibold">Steve <span className="ml-2 rounded bg-white/10 px-2 py-1 text-xs font-normal">Local profile</span></p><p className="my-5 text-sm leading-6 text-stone-300">This is a local profile, not a Minecraft sign-in. Microsoft sign-in isn’t available here yet, and we don’t collect passwords. Your instances and settings stay on this device.</p><button onClick={() => setModal(null)} className={`${button} w-full bg-[#dfbf8f] text-[#2c3025]`}>Got it</button></Modal>}
  </div>;
}
