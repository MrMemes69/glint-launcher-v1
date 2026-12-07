import { useState } from 'react';
import { Icon } from '../../components/Icon';
import { contentCategories } from '../../data/launcher';
import { button } from '../../styles';
import type { ContentEntry, Instance } from '../../types';

export function InstanceContent({ instance, worlds, change }: { instance: Instance; worlds: boolean; change: (values: Partial<Instance>) => void }) {
  const [category, setCategory] = useState<ContentEntry['type']>(worlds ? 'world' : 'mod');
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');
  const spec = contentCategories.find(item => item.type === category)!;
  const contents = instance.contents || [];
  const all = contents.filter(item => item.type === category);
  const filtered = all.filter(item => item.name.toLowerCase().includes(query.toLowerCase()));
  function update(next: ContentEntry[]) {
    const presetCount = Math.max(0, instance.mods - contents.filter(item => item.type === 'mod' && item.enabled).length);
    change({ contents: next, mods: presetCount + next.filter(item => item.type === 'mod' && item.enabled).length });
  }
  function register(files: FileList | null) {
    if (!files) return;
    const next = [...contents];
    let added = 0;
    for (const file of Array.from(files).slice(0, 100)) {
      if (!file.name.toLowerCase().endsWith(spec.extension) || next.some(item => item.type === category && item.name === file.name) || next.length >= 100) continue;
      next.push({ id: crypto.randomUUID(), name: file.name.slice(0, 160), type: category, size: file.size, enabled: category !== 'mod' || instance.loader !== 'Vanilla' }); added++;
    }
    update(next); setMessage(`${added} file ${added === 1 ? 'entry' : 'entries'} registered. Duplicate names, unsupported extensions, and entries beyond the 100-file limit were skipped. No file contents were stored.`);
  }
  return <section className="space-y-4">
    <div><h3 className="text-base font-semibold">{worlds ? 'Worlds & instance files' : 'Mods, textures & shaders'}</h3><p className="mt-2 text-sm leading-6 text-stone-300">Plan this instance’s file inventory. Only names, sizes, and enable preferences are saved—not the files themselves.</p></div>
    {!worlds && <div className="flex flex-wrap gap-1">{contentCategories.filter(item => item.type !== 'world').map(item => <button key={item.type} type="button" aria-pressed={category === item.type} onClick={() => { setCategory(item.type); setQuery(''); setMessage(''); }} className={`${button} ${category === item.type ? 'bg-[#454d38] text-[#f0d6ae]' : 'bg-black/10 text-stone-300'}`}>{item.label}<span className="text-xs">{contents.filter(c => c.type === item.type).length}</span></button>)}</div>}
    {category === 'mod' && instance.loader === 'Vanilla' && <p className="rounded-lg border border-amber-200/20 bg-amber-950/20 p-3 text-sm text-amber-100">Vanilla does not load mods. Select Fabric, Forge, or NeoForge in Game version before enabling mod entries.</p>}
    {category === 'mod' && instance.mods > contents.filter(item => item.type === 'mod' && item.enabled).length && <p className="text-sm text-stone-300">{instance.mods - contents.filter(item => item.type === 'mod' && item.enabled).length} sample mod entries are included in this preset’s count; their individual file names aren’t available in this preview.</p>}
    <label className="flex items-center gap-2 rounded-lg border border-white/15 px-3"><Icon name="search" className="h-4 w-4 text-stone-300" /><input aria-label={`Search ${spec.label.toLowerCase()}`} value={query} onChange={event => setQuery(event.target.value)} placeholder={`Search ${spec.label.toLowerCase()}…`} className="min-h-11 min-w-0 w-full bg-transparent text-sm outline-none" /></label>
    <div className="overflow-hidden rounded-xl border border-white/10 bg-black/10">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs text-stone-300"><span>{all.length} registered · {all.filter(item => item.enabled).length} enabled</span><code>/{spec.directory}</code></div>
      <div className="max-h-64 space-y-2 overflow-y-auto p-2">{filtered.length ? filtered.map(item => <div key={item.id} className="flex flex-wrap items-center gap-3 rounded-lg bg-white/[0.03] p-3"><Icon name={worlds ? 'folder' : 'box'} className="h-5 w-5 text-[#e5c69b]" /><div className="min-w-0 flex-1"><p className="break-all text-sm font-medium">{item.name}</p><p className="mt-1 text-xs text-stone-300">{item.size < 1024 * 1024 ? `${Math.ceil(item.size / 1024)} KB` : `${(item.size / 1024 / 1024).toFixed(1)} MB`} · Metadata only</p></div>{!worlds && <button type="button" aria-pressed={item.enabled} disabled={category === 'mod' && instance.loader === 'Vanilla'} aria-label={`${item.enabled ? 'Disable' : 'Enable'} ${item.name}`} onClick={() => update(contents.map(c => c.id === item.id ? { ...c, enabled: !c.enabled } : c))} className={`${button} disabled:opacity-60 ${item.enabled ? 'bg-[#46533a] text-[#dfedcf]' : 'bg-white/5 text-stone-300'}`}>{item.enabled ? 'Enabled' : 'Disabled'}</button>}<button type="button" aria-label={`Remove ${item.name} metadata`} title="Remove metadata entry, not the original file" onClick={() => update(contents.filter(c => c.id !== item.id))} className={`${button} px-2 text-stone-300 hover:bg-white/10`}><Icon name="close" className="h-4 w-4" /></button></div>) : <div className="p-6 text-center"><Icon name="folder" className="mx-auto mb-3 h-8 w-8 text-[#aebe9f]" /><p className="text-sm text-stone-300">{query ? 'No matching file entries.' : `No ${spec.label.toLowerCase()} registered yet.`}</p></div>}</div>
    </div>
    <label className="block rounded-xl border border-dashed border-white/20 p-4 text-sm"><span className="mb-3 block font-medium">Register {spec.extension} file metadata</span><input type="file" multiple accept={spec.extension} aria-label={`Register ${spec.label.toLowerCase()} file metadata`} onChange={event => { register(event.target.files); event.target.value = ''; }} className="min-h-11 w-full text-sm file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-[#454c39] file:px-3 file:text-[#f0d6ae]" /></label>
    {message && <p role="status" className="text-sm leading-6 text-[#d7e7c4]">{message}</p>}
    <p className="text-sm leading-6 text-stone-300">{worlds ? 'Native integration is required to open saves, back up worlds, inspect level.dat, or restore an archive. Registering an archive does not import its world.' : 'A native launcher must copy these files, verify compatibility and dependencies, and apply enable preferences. Shader packs also need a compatible shader mod.'}</p>
  </section>;
}
