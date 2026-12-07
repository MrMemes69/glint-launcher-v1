import { useEffect, useRef, useState } from 'react';
import { Icon, IconLabel } from '../../components/Icon';
import { loaderName, modrinthErrorMessage, packFile, packPage, packReleases, type PackRelease } from './modrinth';
import type { PackSelection } from './types';
import { PackImage } from './PackImage';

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
    }).catch(e => { if (!controller.signal.aborted) setVersionError(modrinthErrorMessage(e)); });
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
