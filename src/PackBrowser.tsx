import { useEffect, useRef, useState } from 'react';
import { Icon, IconLabel } from './Icon';
import { loaderName, packFile, packGameVersions, packLoaders, packPage, packPageSize, packReleases, searchPacks, type Modpack, type PackFilters, type PackRelease } from './modrinth';

export type PackSelection = { pack: Modpack; filters: Pick<PackFilters, 'loader' | 'version'> };
const categories = [['adventure', 'Adventure'], ['optimization', 'Optimization'], ['technology', 'Technology'], ['magic', 'Magic'], ['quests', 'Quests'], ['multiplayer', 'Multiplayer']];
const number = new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 });
const initialFilters = { query: '', loader: '', version: '', category: '', sort: 'downloads', page: 0 };
const curseForgeCatalog = 'https://www.curseforge.com/minecraft/search?class=modpacks';
const message = (e: unknown) => e instanceof Error && e.name !== 'TypeError' ? e.message : 'Couldn’t connect to Modrinth. Check your connection and try again.';

function PackImage({ pack }: { pack: Modpack }) {
  const [failed, setFailed] = useState(false);
  return <span className="pack-image" aria-hidden="true">{pack.icon_url?.startsWith('https://cdn.modrinth.com/') && !failed ? <img src={pack.icon_url} alt="" loading="lazy" onError={() => setFailed(true)} /> : <Icon name="box" className="h-6 w-6" />}</span>;
}

export function PackBrowser({ active, open }: { active: boolean; open: (selection: PackSelection) => void }) {
  const [source, setSource] = useState<'modrinth' | 'curseforge'>('modrinth');
  const [filters, setFilters] = useState<PackFilters>(initialFilters);
  const [versions, setVersions] = useState<string[]>([]);
  const [results, setResults] = useState<{ hits: Modpack[]; total_hits: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const resultHead = useRef<HTMLHeadingElement>(null);
  const live = active && source === 'modrinth';

  useEffect(() => {
    if (!live || versions.length) return;
    const controller = new AbortController();
    packGameVersions(controller.signal).then(tags => {
      if (!controller.signal.aborted) setVersions(tags.filter(tag => tag.version_type === 'release').map(tag => tag.version));
    }).catch(() => {});
    return () => controller.abort();
  }, [live, versions.length]);

  useEffect(() => {
    if (!live) return;
    const controller = new AbortController();
    setLoading(true);
    setError('');
    const timer = window.setTimeout(() => {
      searchPacks({ ...filters, query: filters.query.trim() }, controller.signal)
        .then(data => { if (!controller.signal.aborted) setResults(data); })
        .catch(e => { if (!controller.signal.aborted) setError(message(e)); })
        .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    }, 280);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [filters, live, retry]);

  function patch(value: Partial<PackFilters>) {
    setFilters(previous => ({ ...previous, page: 0, ...value }));
  }
  function move(page: number) {
    patch({ page });
    resultHead.current?.focus({ preventScroll: true });
    resultHead.current?.scrollIntoView({ block: 'nearest' });
  }
  const total = results?.total_hits ?? 0;
  const filtered = Boolean(filters.loader || filters.version || filters.category || filters.query.trim());

  return <section aria-label="Modpack catalog">
    <div className="source-switch" aria-label="Modpack sources">
      <button aria-pressed={source === 'modrinth'} onClick={() => setSource('modrinth')}><span className="source-symbol source-modrinth"><Icon name="layers" /></span><span><strong>Modrinth</strong><small>Search and download</small></span><span className="source-status">{error ? 'Unavailable' : <><span /> Live API</>}</span></button>
      <button aria-pressed={source === 'curseforge'} onClick={() => setSource('curseforge')}><span className="source-symbol source-curseforge"><Icon name="box" /></span><span><strong>CurseForge</strong><small>External catalog</small></span><Icon name="chevron" className="ml-auto h-4 w-4 text-[#a5a99b]" /></button>
    </div>
    {source === 'curseforge' ? <div className="pack-empty">
      <span className="source-symbol source-curseforge"><Icon name="box" /></span><h2>Looking for a CurseForge pack?</h2><p>We haven’t connected CurseForge to Flint yet. For now, you can search and download packs on CurseForge’s website.</p>
      <a className="flint-action flint-primary" href={curseForgeCatalog} target="_blank" rel="noreferrer">Open CurseForge <Icon name="external" className="h-4 w-4" /></a>
    </div> : <>
      <div className="catalog-controls">
        <label className="catalog-search"><Icon name="search" className="h-4 w-4" /><input type="search" aria-label="Search Modrinth modpacks" value={filters.query} maxLength={150} onChange={e => patch({ query: e.target.value })} placeholder="Search Modrinth modpacks…" /></label>
        <div className="catalog-filters">
          <label><IconLabel icon="box">Game version</IconLabel>{versions.length ? <select value={filters.version} onChange={e => patch({ version: e.target.value })}><option value="">Any version</option>{versions.map(version => <option key={version}>{version}</option>)}</select> : <input value={filters.version} maxLength={24} onChange={e => patch({ version: e.target.value.trim() })} placeholder="Any version" />}</label>
          <label><IconLabel icon="cpu">Mod loader</IconLabel><select value={filters.loader} onChange={e => patch({ loader: e.target.value })}><option value="">Any loader</option>{packLoaders.map(loader => <option key={loader} value={loader}>{loaderName(loader)}</option>)}</select></label>
          <label><IconLabel icon="tag">Category</IconLabel><select value={filters.category} onChange={e => patch({ category: e.target.value })}><option value="">All categories</option>{categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <label><IconLabel icon="sort">Sort by</IconLabel><select value={filters.sort} onChange={e => patch({ sort: e.target.value })}><option value="downloads">Most downloaded</option><option value="relevance">Relevance</option><option value="updated">Recently updated</option><option value="newest">Newest first</option></select></label>
        </div>
      </div>
      <div className="catalog-heading">
        <h2 ref={resultHead} tabIndex={-1}>{filtered ? 'Search results' : 'Explore modpacks'}</h2>
        <span role="status">{loading ? 'Searching Modrinth…' : error ? 'Catalog unavailable' : `${total.toLocaleString()} ${total === 1 ? 'modpack' : 'modpacks'}`}</span>
        {filtered && <button className="flint-action catalog-reset" onClick={() => setFilters(initialFilters)}><Icon name="close" className="h-3.5 w-3.5" />Clear filters</button>}
      </div>
      {loading ? <div className="pack-results" aria-hidden="true">{Array.from({ length: 6 }, (_, n) => <div className="pack-card pack-skeleton" key={n}><span /><div><i /><i /></div></div>)}</div>
        : error ? <div className="pack-empty"><Icon name="box" /><h3>We couldn’t load the packs</h3><p>{error}</p><button className="flint-action" onClick={() => setRetry(n => n + 1)}><Icon name="refresh" className="h-4 w-4" />Try again</button></div>
        : !results?.hits.length ? <div className="pack-empty"><Icon name="search" /><h3>Nothing quite matches yet</h3><p>Try another name, or give your search a little more room by removing a filter.</p><button className="flint-action" onClick={() => setFilters(initialFilters)}><Icon name="refresh" className="h-4 w-4" />Start a fresh search</button></div>
        : <>
          <div className="pack-results">{results.hits.map(pack => <button key={pack.project_id} className="pack-card" aria-label={`View versions for ${pack.title}`} onClick={() => open({ pack, filters: { loader: filters.loader, version: filters.version } })}>
            <span className="pack-card-top"><PackImage pack={pack} /><span className="pack-card-title"><strong>{pack.title}</strong><span>by {pack.author}</span></span><Icon name="chevron" className="ml-auto h-4 w-4 text-[#d8bc91]" /></span>
            <span className="pack-description">{pack.description}</span>
            <span className="pack-meta"><span className="pack-tags">{pack.categories.filter(category => packLoaders.some(loader => loader === category)).slice(0, 2).map(loader => <span key={loader}>{loaderName(loader)}</span>)}</span><span className="pack-count" title={`${pack.downloads.toLocaleString()} downloads`}><Icon name="download" className="h-3.5 w-3.5" />{number.format(pack.downloads)}</span></span>
          </button>)}</div>
          <div className="catalog-pagination"><span>{filters.page * packPageSize + 1}–{filters.page * packPageSize + results.hits.length} of {total.toLocaleString()}</span><div><button className="flint-action" disabled={filters.page === 0} onClick={() => move(filters.page - 1)}><Icon name="chevron" className="h-4 w-4 rotate-180" /> Previous</button><button className="flint-action" disabled={(filters.page + 1) * packPageSize >= total || (filters.page + 1) * packPageSize >= 10000} onClick={() => move(filters.page + 1)}>Next <Icon name="chevron" className="h-4 w-4" /></button></div></div>
        </>}
    </>}
  </section>;
}

export function PackDetails({ selection, downloaded }: { selection: PackSelection; downloaded: (pack: string, file: string) => void }) {
  const { pack, filters } = selection;
  const [releases, setReleases] = useState<PackRelease[] | null>(null);
  const [chosen, setChosen] = useState('');
  const [versionError, setVersionError] = useState('');
  const [downloadError, setDownloadError] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState('');
  const [tryAgain, setTryAgain] = useState(0);
  const transfer = useRef<AbortController | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    packReleases(pack, filters, controller.signal).then(list => {
      if (controller.signal.aborted) return;
      const available = list.filter(packFile).sort((a, b) => b.date_published.localeCompare(a.date_published));
      setReleases(available);
      setChosen((available.find(item => item.version_type === 'release') ?? available[0])?.id ?? '');
    }).catch(e => { if (!controller.signal.aborted) setVersionError(message(e)); });
    return () => controller.abort();
  }, [pack, filters, tryAgain]);
  useEffect(() => () => transfer.current?.abort(), []);

  const release = releases?.find(item => item.id === chosen);
  const archive = release && packFile(release);
  async function download() {
    if (!archive || transfer.current) return;
    const controller = new AbortController();
    transfer.current = controller;
    setBusy(true);
    setDownloadError('');
    setSent('');
    try {
      const response = await fetch(archive.url, { signal: controller.signal, redirect: 'error' });
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      if (controller.signal.aborted) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = archive.filename;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30000);
      setSent(archive.filename);
      downloaded(pack.title, archive.filename);
    } catch {
      if (!controller.signal.aborted) setDownloadError('The archive couldn’t be downloaded. Retry here or download it on Modrinth.');
    } finally {
      transfer.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }
  return <div className="pack-details">
    <div className="flex items-center gap-3"><PackImage pack={pack} /><div><p className="text-sm font-medium text-[#cce2b9]">Modrinth</p><p className="mt-1 text-sm text-[#abb1a4]">by {pack.author} · {pack.downloads.toLocaleString()} downloads</p></div></div>
    <p className="text-sm leading-6 text-[#dddcd2]">{pack.description}</p>
    <section className="pack-release">
      <h3 className="text-sm font-semibold"><IconLabel icon="layers">Choose a release</IconLabel></h3>
      {(filters.version || filters.loader) && <p className="text-xs text-[#abb1a4]">Filtered to {[filters.version, filters.loader && loaderName(filters.loader)].filter(Boolean).join(' · ')}</p>}
      {versionError ? <div role="alert"><p className="text-sm text-[#e9c6a4]">{versionError}</p><button className="flint-action mt-2" onClick={() => { setVersionError(''); setTryAgain(n => n + 1); }}>Retry releases</button></div>
      : !releases ? <p role="status" className="text-sm text-[#abb1a4]">Loading releases…</p>
      : releases.length ? <label className="block text-sm"><span className="sr-only">Modpack release</span><select disabled={busy} value={chosen} onChange={e => { setChosen(e.target.value); setSent(''); setDownloadError(''); }}>{releases.map(item => <option key={item.id} value={item.id}>{item.name} · {item.version_type}</option>)}</select></label>
      : <p className="text-sm text-[#abb1a4]">No downloadable archives match this selection. Check the project on Modrinth for other versions.</p>}
      {release && archive && <div className="flex flex-wrap gap-2 pack-tags">{release.loaders.map(loader => <span key={loader}>{loaderName(loader)}</span>)}{release.game_versions.map(version => <span key={version}>{version}</span>)}<span>{archive.size >= 1024 * 1024 ? `${(archive.size / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(archive.size / 1024)} KB`}</span></div>}
    </section>
    <div className="flex flex-wrap gap-2">{archive && <button className="flint-action flint-primary" type="button" disabled={busy} onClick={() => void download()}><Icon name="download" className="h-4 w-4" />{busy ? 'Downloading…' : 'Download .mrpack'}</button>}<a className="flint-action" href={packPage(pack)} target="_blank" rel="noreferrer">View on Modrinth <Icon name="external" className="h-4 w-4" /></a></div>
    {sent && <p role="status" className="break-all text-sm text-[#cce2b9]">Sent {sent} to your browser’s downloads.</p>}
    {downloadError && <p role="alert" className="text-sm text-[#e9c6a4]">{downloadError}</p>}
    <p className="text-xs leading-5 text-[#abb1a4]">We’ll download the pack, but won’t install it here. To play, open the .mrpack file in a desktop launcher that supports Modrinth packs.</p>
  </div>;
}
