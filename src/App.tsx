import { useEffect, useRef, useState } from 'react';

import { Icon, IconLabel, type IconName } from './Icon';
import { PackBrowser, PackDetails, type PackSelection } from './PackBrowser';

const instanceIcons = [
  { id: 'grass', name: 'Grass block', category: 'Blocks', hint: 'Classic survival' },
  { id: 'craft', name: 'Crafting table', category: 'Blocks', hint: 'Build & create' },
  { id: 'diamond', name: 'Diamond', category: 'Treasures', hint: 'Something special' },
  { id: 'stone', name: 'Amethyst', category: 'Treasures', hint: 'A little magic' },
  { id: 'redstone', name: 'Redstone', category: 'Treasures', hint: 'Technical worlds' },
  { id: 'ender', name: 'Ender pearl', category: 'Treasures', hint: 'Far-off adventures' },
  { id: 'pickaxe', name: 'Diamond pickaxe', category: 'Equipment', hint: 'Ready to explore' },
  { id: 'potion', name: 'Potion', category: 'Equipment', hint: 'Try something new' },
];
function Block({ kind = 'grass', className = '' }: { kind?: string; className?: string }) {
  const id = instanceIcons.some(item => item.id === kind) ? kind : 'grass';
  return <svg viewBox="0 0 64 64" className={`h-12 w-12 shrink-0 ${className}`} aria-hidden="true"><use href={`/brand/instance-icons.svg#${id}`} /></svg>;
}
function InstanceIconGallery({ value, change }: { value: string; change: (kind: string) => void }) {
  const [category, setCategory] = useState('All icons');
  const chosen = instanceIcons.find(item => item.id === value) || instanceIcons[0];
  return <fieldset className="rounded-xl border border-white/10 bg-[#23271f] p-4">
    <legend className="px-2 text-sm font-semibold">Choose an instance icon</legend>
    <div className="mb-4 flex items-center gap-4 rounded-xl bg-[#343c2c] p-3">
      <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#20271b]"><Block kind={value} className="h-16 w-16" /></span>
      <div><p className="text-xs font-medium tracking-wider text-[#e5c69b]">SELECTED ICON</p><p className="mt-1 text-base font-semibold">{chosen.name}</p><p className="mt-1 text-sm text-stone-300">Used in your library and launch picker.</p></div>
    </div>
    <div aria-label="Icon categories" className="mb-3 flex flex-wrap gap-1">{['All icons', 'Blocks', 'Treasures', 'Equipment'].map(label => <button key={label} type="button" aria-pressed={category === label} onClick={() => setCategory(label)} className={`min-h-11 rounded-lg px-3 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6bc81] ${category === label ? 'bg-[#454d38] text-[#f0d6ae]' : 'text-stone-300 hover:bg-white/5'}`}>{label}</button>)}</div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{instanceIcons.filter(item => category === 'All icons' || item.category === category).map(item => <button key={item.id} type="button" aria-label={`Use ${item.name} icon`} aria-pressed={value === item.id} onClick={() => change(item.id)} className={`relative flex min-h-[130px] flex-col items-center justify-center gap-2 rounded-xl border px-2 py-3 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6bc81] ${value === item.id ? 'border-[#dfbf8f] bg-[#404936] shadow-[inset_0_0_0_1px_#dfbf8f33]' : 'border-white/[0.08] bg-[#2c3226] hover:border-[#adb997]/50 hover:bg-[#353e2d]'}`}>
      {value === item.id && <span className="absolute top-2 right-2 rounded-full bg-[#dfbf8f] p-0.5 text-[#293222]"><Icon name="check" className="h-3 w-3" /></span>}
      <Block kind={item.id} className="h-14 w-14" /><span className="text-sm font-medium">{item.name}</span><span className="text-xs text-stone-300">{item.hint}</span>
    </button>)}</div>
  </fieldset>;
}
type ContentEntry = { id: string; name: string; type: 'mod' | 'resource' | 'shader' | 'world'; size: number; enabled: boolean };
type Instance = { id: string; name: string; version: string; loader: string; mods: number; kind: string; last: string; group: string; notes?: string; tags?: string; loaderVersion?: string; memory?: number; javaPath?: string; jvm?: string; resolution?: string; fullscreen?: boolean; server?: string; backup?: boolean; console?: string; contents?: ContentEntry[]; advanced?: Record<string, string | boolean> };
const contentCategories = [
  { type: 'mod', label: 'Mods', extension: '.jar', directory: 'mods' },
  { type: 'resource', label: 'Resource packs', extension: '.zip', directory: 'resourcepacks' },
  { type: 'shader', label: 'Shader packs', extension: '.zip', directory: 'shaderpacks' },
  { type: 'world', label: 'Worlds', extension: '.zip', directory: 'saves' },
] as const;
function InstanceContent({ instance, worlds, change }: { instance: Instance; worlds: boolean; change: (values: Partial<Instance>) => void }) {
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
const defaults: Instance[] = [
  { id: 'vanilla', name: 'Just Minecraft', version: '1.21.4', loader: 'Vanilla', mods: 0, kind: 'grass', last: '2 hours ago', group: 'Vanilla' },
  { id: 'fabric', name: 'A little more Minecraft', version: '1.21.4', loader: 'Fabric', mods: 42, kind: 'diamond', last: 'Yesterday', group: 'Modded' },
  { id: 'create', name: 'Create & chill', version: '1.20.1', loader: 'Forge', mods: 128, kind: 'craft', last: '3 days ago', group: 'Modded' },
  { id: 'old', name: 'The good old days', version: '1.8.9', loader: 'Vanilla', mods: 0, kind: 'stone', last: 'Last week', group: 'Vanilla' },
];
const updates = [
  {
    id: 'garden', category: 'Minecraft', label: 'JAVA 1.21.4', date: 'Dec 3, 2024', title: 'A quiet forest. An unexpected visitor.',
    summary: 'Meet the Pale Garden, discover pale oak, and keep an eye on the Creaking.',
    paragraphs: ['The Garden Awakens introduced the Pale Garden biome, pale oak wood, hanging moss, and the Creaking in Java Edition 1.21.4.', 'The Creaking is tied to a Creaking Heart hidden among the trees. Explore carefully after dark—and keep your eyes open.', 'Already have a world you love? Back it up before moving to another Minecraft version. Modded instances also need compatible loader and mod versions.'],
    kind: 'grass', link: 'https://www.minecraft.net/en-us/article/minecraft-java-edition-1-21-4',
  },
  {
    id: 'flint', category: 'Launcher', label: 'FLINT 0.2.0', date: 'Preview release', title: 'Your instances, a little more at home.',
    summary: 'Quick switching, one-click duplication, and memory settings that stay put.',
    paragraphs: ['Flint keeps your instance configurations and memory preferences on this device.', 'Use the instance picker in the launch bar to change your launch target. The library lets you edit and duplicate configurations without changing that target.', 'Modpack archives can be downloaded from Modrinth. Installing packs, downloading Minecraft game files, signing in with Microsoft, and starting the game still require a desktop launcher.'],
    kind: 'craft', link: '',
  },
  {
    id: 'memory', category: 'Guides', label: 'QUICK GUIDE', date: '3 min read', title: 'More RAM isn’t always better.',
    summary: 'Find a comfortable starting point for vanilla and modded Minecraft.',
    paragraphs: ['For vanilla Minecraft, 4 GB is a reasonable starting point. Larger modpacks often benefit from 6–8 GB, but follow the modpack author’s recommendation.', 'Leave memory available for your operating system and other apps. Allocating all of your RAM to Java can make the whole machine slower.', 'Open Settings → Java & memory to adjust memory allocation. Flint saves your selection locally; the preview does not apply it to a running Java process.'],
    kind: 'diamond', link: '',
  },
];
function NewsArtwork() {
  const [failed, setFailed] = useState(false);
  return failed ? <div className="absolute inset-0 flex items-center justify-end bg-gradient-to-br from-[#4d6652] to-[#16291e] pr-12"><Icon name="news" className="h-28 w-28 text-[#c6d6b8]" /></div> : <img src="/images/block-world.jpg" alt="A block-world forest and mountain valley at sunset" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover object-[center_46%]" />;
}
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6bc81] disabled:cursor-not-allowed disabled:opacity-60';
const field = 'mt-2 min-h-11 w-full rounded-lg border border-white/15 bg-[#202222] px-3 text-sm text-stone-100 outline-none focus:ring-2 focus:ring-[#e6bc81]';
const settingsCard = 'rounded-xl border border-white/10 bg-[#272c24] p-4';
const memoryLabel = (gb: number) => `${gb.toLocaleString(undefined, { maximumFractionDigits: 2 })} GB`;
function InstanceRow({ item, current, memory, edit, duplicate }: { item: Instance; current: boolean; memory: number; edit: () => void; duplicate: () => void }) {
  return <div className={`library-row ${current ? 'library-row-current' : ''}`}>
    <div className="library-identity">
      <span className="instance-art"><Block kind={item.kind} className="h-9 w-9" /></span><span className="min-w-0"><span className="block truncate text-sm font-semibold" title={item.name}>{item.name}</span><span className="mt-1 block text-xs text-[#b9bdb1]">{item.loader} · {item.version}{item.mods > 0 ? ` · ${item.mods} mods` : ''}</span></span>
    </div>
    <p className="library-group truncate text-sm text-[#b9bdb1]" title={item.group}>{item.group}</p>
    <div className="library-memory"><p className="text-sm tabular-nums">{memoryLabel(item.memory ?? memory)}</p>{current && <p className="mt-1 text-xs text-[#c8dfb4]">Launch target</p>}</div>
    <div className="library-actions"><button onClick={edit} aria-label={`Edit ${item.name}`} className="flint-action"><Icon name="edit" className="h-4 w-4" /><span>Edit</span></button><button onClick={duplicate} aria-label={`Duplicate ${item.name}`} title="Duplicate configuration" className="flint-action square-action"><Icon name="copy" className="h-4 w-4" /></button></div>
  </div>;
}
function MemoryDial({ value, change, id }: { value: number; change: (value: number) => void; id: string }) {
  const min = 512, max = 16384, step = 256;
  const [typed, setTyped] = useState(String(value));
  useEffect(() => setTyped(String(value)), [value]);
  const set = (n: number) => change(Math.max(min, Math.min(max, Math.round(n))));
  const percentage = (value - min) / (max - min) * 100;
  return <div className="space-y-2">
    <div className="flex flex-wrap items-start gap-x-4 gap-y-3">
      <div className="min-w-0 basis-[220px] flex-1">
        <div className="relative flex h-11 items-center overflow-hidden rounded-lg border border-white/15 bg-[#20261e] px-2 shadow-[inset_0_1px_3px_#0004]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 inset-y-0 flex items-center justify-between">{Array.from({ length: 33 }, (_, index) => <span key={index} className={`${index % 4 === 0 ? 'h-4 bg-[#a7b18f]/60' : 'h-2 bg-[#8c977d]/35'} w-px`} />)}</div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 bottom-1.5 h-px rounded-full bg-[#10160f]"><span className="block h-full rounded-full bg-[#c5ad87]" style={{ width: `${percentage}%` }} /></div>
          <input id={`${id}-wheel`} type="range" aria-label="Maximum memory tuning wheel" aria-valuetext={`${value} MiB`} min={min} max={max} step={step}
            value={Math.max(min, Math.min(max, Math.round(value / step) * step))} onChange={event => set(Number(event.target.value))}
            className="relative z-10 min-h-11 w-full cursor-ew-resize appearance-none rounded-lg bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-[#e6bc81] [&::-webkit-slider-runnable-track]:h-6 [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-[#edd3aa] [&::-webkit-slider-thumb]:bg-[repeating-linear-gradient(0deg,#b89b70_0px,#b89b70_1px,#ddc49e_1px,#ddc49e_3px)] [&::-webkit-slider-thumb]:shadow-[0_1px_3px_#0006] [&::-moz-range-track]:h-6 [&::-moz-range-track]:bg-transparent [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded [&::-moz-range-thumb]:border-[#edd3aa] [&::-moz-range-thumb]:bg-[repeating-linear-gradient(0deg,#b89b70_0px,#b89b70_1px,#ddc49e_1px,#ddc49e_3px)]" />
        </div>
        <div aria-hidden="true" className="mt-1.5 flex justify-between text-xs tabular-nums text-stone-300"><span>512</span><span>8,192</span><span>16,384 MiB</span></div>
      </div>
      <div className="w-[116px] shrink-0">
        <label htmlFor={`${id}-mib`} className="sr-only">Exact allocation in MiB</label>
        <div className="flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-[#20261e] px-3 focus-within:ring-2 focus-within:ring-[#e6bc81]"><input id={`${id}-mib`} aria-label="Maximum memory in MiB" type="number" min={min} max={max} step="1" inputMode="numeric" value={typed}
          onChange={event => { setTyped(event.target.value); const n = Number(event.target.value); if (event.target.value && Number.isInteger(n) && n >= min && n <= max) change(n); }}
          onBlur={() => { const n = Number(typed); const next = Number.isFinite(n) && typed !== '' ? Math.max(min, Math.min(max, Math.round(n))) : value; set(next); setTyped(String(next)); }}
          className="min-h-11 w-full min-w-0 bg-transparent text-sm font-medium tabular-nums text-stone-100 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" /><span className="text-xs text-stone-300">MiB</span></div>
        <p className="mt-1.5 text-right text-xs tabular-nums text-stone-300">{memoryLabel(value / 1024)}</p>
      </div>
    </div>
    <p className="text-xs leading-5 text-stone-300">Drag or use arrow keys for 256 MiB steps. Type an exact value on the right.</p>
  </div>;
}
function readLocal<T,>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
}
const preferenceDefaults: Record<string, string | boolean> = {
  startPage: 'Play', closeBehavior: 'Keep open', updates: 'Stable releases',
  snapshots: false, resolution: '1280 × 720', fullscreen: false,
  javaMode: 'Automatic by Minecraft version', javaPath: '', jvm: '',
  downloads: '4', bandwidth: 'Unlimited', verify: true,
  instancesPath: '', backupsPath: '', backup: true, backupCount: '5',
  console: 'On crash', timestamps: true, logLevel: 'Info',
  reducedMotion: false, discord: false, fps: 'Unlimited', launchArgs: '',
};
type PreferenceControl = { key: string; label: string; help: string; options?: string[]; placeholder?: string; toggle?: boolean };
const settingGroups: Record<string, { title: string; description: string; controls: PreferenceControl[] }> = {
  General: { title: 'Make yourself at home', description: 'A few small things to make Flint feel right for you.', controls: [
    { key: 'startPage', label: 'When Flint opens', help: 'Choose where you’d like to start next time.', options: ['Play', 'Instances', 'Modpacks', 'Activity'] },
    { key: 'closeBehavior', label: 'After the game starts', help: 'For the desktop launcher. This won’t close your browser.', options: ['Keep open', 'Minimize launcher', 'Hide until game closes'] },
    { key: 'updates', label: 'Updates to receive', help: 'Choose stable updates or try beta releases in the desktop launcher.', options: ['Stable releases', 'Beta releases'] },
    { key: 'snapshots', label: 'Show Minecraft snapshots', help: 'Keep this preference for when live Minecraft versions are available.', toggle: true },
    { key: 'reducedMotion', label: 'Use less animation', help: 'Keep things still by turning off interface transitions.', toggle: true },
  ] },
  'Java & memory': { title: 'Give Minecraft room to breathe', description: 'Set your usual Java and memory choices. You can change them for each instance.', controls: [
    { key: 'javaMode', label: 'Which Java to use', help: 'The desktop launcher is needed to find Java on your computer.', options: ['Automatic by Minecraft version', 'Custom executable'] },
    { key: 'javaPath', label: 'Path to Java', help: 'We’ll save the path here, but can’t check files from your browser.', placeholder: '/path/to/java/bin/java' },
    { key: 'jvm', label: 'Extra Java options', help: 'For advanced tuning. Use the memory controls above instead of adding -Xmx.', placeholder: '-XX:+UseG1GC' },
  ] },
  Game: { title: 'Your game, your setup', description: 'Choose how Minecraft should open. These preferences won’t change a running game.', controls: [
    { key: 'resolution', label: 'Window resolution', help: 'The initial size of the game window.', options: ['Auto', '1280 × 720', '1600 × 900', '1920 × 1080', '2560 × 1440'] },
    { key: 'fullscreen', label: 'Start fullscreen', help: 'Uses the game’s fullscreen launch option.', toggle: true },
    { key: 'fps', label: 'Frame rate limit', help: 'Your preferred limit. Applying it needs a connection to the game.', options: ['Unlimited', '60', '120', '144', '165', '240'] },
    { key: 'launchArgs', label: 'Extra launch options', help: 'Advanced game arguments. Keep passwords and account tokens out of here.', placeholder: 'Optional game arguments' },
    { key: 'discord', label: 'Show what I’m playing on Discord', help: 'Off by default. Sharing your activity needs the desktop launcher.', toggle: true },
  ] },
  Downloads: { title: 'Keep downloads comfortable', description: 'Preferences for desktop downloads. Your browser handles modpack downloads separately.', controls: [
    { key: 'downloads', label: 'Downloads at once', help: 'Try a lower number if your connection struggles.', options: ['1', '2', '4', '8'] },
    { key: 'bandwidth', label: 'Download speed limit', help: 'Leave some bandwidth for everything else. Saved for the desktop launcher.', options: ['Unlimited', '1 MB/s', '5 MB/s', '10 MB/s', '25 MB/s'] },
    { key: 'verify', label: 'Check files after downloading', help: 'Ask the desktop launcher to check files against the provider’s file hashes.', toggle: true },
  ] },
  'Files & backups': { title: 'A place for everything', description: 'Plan where your instances and backups will live. This browser can’t create folders or backups.', controls: [
    { key: 'instancesPath', label: 'Where to keep instances', help: 'Leave this blank to use the desktop launcher’s usual folder.', placeholder: 'Use the default instance folder' },
    { key: 'backupsPath', label: 'Where to keep backups', help: 'A separate drive is a good choice for important worlds.', placeholder: 'Use the default backup folder' },
    { key: 'backup', label: 'Back up before changing versions', help: 'Save this preference for desktop backups. No backups run here.', toggle: true },
    { key: 'backupCount', label: 'Backups to keep', help: 'How many copies the desktop launcher should keep for each instance.', options: ['3', '5', '10', '20'] },
  ] },
  Diagnostics: { title: 'When you need a closer look', description: 'Choose how to see game logs, or take your settings with you.', controls: [
    { key: 'console', label: 'When to show the console', help: 'Game logs will be available when a desktop game is connected.', options: ['On crash', 'Always', 'Never'] },
    { key: 'timestamps', label: 'Show the time beside log messages', help: 'Makes it easier to follow what happened and when.', toggle: true },
    { key: 'logLevel', label: 'How much detail to log', help: 'Debug logs can include information about your computer.', options: ['Info', 'Warning', 'Debug'] },
  ] },
};
function Toggle({ label, value, change, id }: { label: string; value: boolean; change: (value: boolean) => void; id?: string }) {
  return <button id={id} type="button" role="switch" aria-checked={value} aria-label={label} onClick={() => change(!value)} className="group flex min-h-11 w-11 shrink-0 items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#e6bc81]">
    <span aria-hidden="true" className={`relative h-5 w-9 rounded-full border transition-colors duration-150 motion-reduce:transition-none ${value ? 'border-[#a5b890] bg-[#95aa7e] group-hover:bg-[#a6ba91]' : 'border-[#747c6a] bg-[#363e30] group-hover:border-[#a0a891]'}`}>
      <span className={`absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full shadow-sm transition-[transform,background-color] duration-150 motion-reduce:transition-none ${value ? 'translate-x-4 bg-[#20281b]' : 'translate-x-0 bg-[#c5cbbd]'}`} />
    </span>
  </button>;
}
const settingsIcons: Record<string, IconName> = {
  General: 'sliders', 'Java & memory': 'cpu', Game: 'monitor', Downloads: 'download',
  'Files & backups': 'shield', Diagnostics: 'terminal', Accounts: 'user',
};
function SettingsPanel({ preferences, update, memory, setMemory, checks, setChecks, account, exportConfig, reset }: {
  preferences: Record<string, string | boolean>; update: (key: string, value: string | boolean) => void;
  memory: number; setMemory: (n: number) => void; checks: boolean; setChecks: (b: boolean) => void;
  account: () => void; exportConfig: () => void; reset: () => void;
}) {
  const [tab, setTab] = useState('General');
  const [confirmReset, setConfirmReset] = useState(false);
  const group = settingGroups[tab];
  return <div className="settings-layout">
    <nav aria-label="Settings categories" className="settings-category-list">{[...Object.keys(settingGroups), 'Accounts'].map(label => <button key={label} onClick={() => { setTab(label); setConfirmReset(false); }} aria-pressed={tab === label}><IconLabel icon={settingsIcons[label]}>{label}</IconLabel></button>)}</nav>
    <div className="min-w-0 max-w-3xl">
      <section className="space-y-4">
        <div><h2 className="text-lg font-semibold">{group?.title || 'Your profile, your privacy'}</h2><p className="mt-1 text-sm leading-6 text-[#b5bbad]">{group?.description || 'This profile stays on your device. Microsoft sign-in isn’t available here yet.'}</p></div>
        <div className="space-y-3">
          {tab === 'Java & memory' && <div className={`${settingsCard} space-y-4`}><div><h3 className="text-base font-semibold"><IconLabel icon="memory">Maximum game memory</IconLabel></h3><p className="mt-2 text-sm leading-6 text-stone-300">The most RAM Java may use. Leave memory for your operating system; hardware capacity isn’t detected in this preview.</p></div><MemoryDial id="global-memory" value={Math.round(memory * 1024)} change={mib => setMemory(mib / 1024)} /></div>}
          {tab === 'General' && <div className={`${settingsCard} flex items-center justify-between gap-4`}><div><h3 className="text-sm font-medium"><IconLabel icon="shield">Pre-launch checks</IconLabel></h3><p className="mt-1 text-sm text-stone-300">Show configuration checks in the launch preview.</p></div><Toggle label="Pre-launch checks" value={checks} change={setChecks} /></div>}
          {group?.controls.map(control => <div key={control.key} className={`${settingsCard} gap-5 ${control.options || control.toggle ? 'flex flex-wrap items-center justify-between' : ''}`}><div className="min-w-0 flex-1"><label htmlFor={`pref-${control.key}`} className="text-sm font-medium">{control.label}</label><p className="mt-2 text-sm leading-6 text-stone-300">{control.help}</p></div>
            {control.toggle ? <Toggle id={`pref-${control.key}`} label={control.label} value={Boolean(preferences[control.key])} change={value => update(control.key, value)} /> : control.options ? <select id={`pref-${control.key}`} value={String(preferences[control.key])} onChange={e => update(control.key, e.target.value)} className={`${field} mt-0 w-full sm:w-auto sm:max-w-[250px]`}>{control.options.map(option => <option key={option} value={option}>{control.key === 'startPage' && option === 'Play' ? 'Home' : option}</option>)}</select> : <input id={`pref-${control.key}`} value={String(preferences[control.key])} onChange={e => update(control.key, e.target.value)} placeholder={control.placeholder} spellCheck={false} maxLength={1000} className={field} />}
          </div>)}
          {tab === 'Accounts' && <div className={`${settingsCard} space-y-5`}><div className="flex items-center gap-4 rounded-lg bg-black/15 p-4"><Block kind="grass" /><div className="flex-1"><p className="text-sm font-semibold">Steve</p><p className="mt-1 text-sm text-stone-300">Local profile · not authenticated</p></div><button onClick={account} className={`${button} bg-white/5 hover:bg-white/10`}>Details</button></div><p className="text-sm leading-6 text-stone-300">Microsoft sign-in, account switching, skins, and entitlement verification require desktop authentication. No passwords or account tokens are collected in this preview.</p><p className="text-sm leading-6 text-stone-300">No analytics are sent by Flint. Discord presence is off by default. This preview loads its font from Google Fonts.</p></div>}
        </div>
      </section>
      {tab === 'Diagnostics' && <section className="mt-5 rounded-xl border border-white/10 bg-[#2d302a] p-5"><h3 className="text-sm font-semibold">Configuration tools</h3><p className="mt-2 text-sm text-stone-300">Export your local instances and preferences. Reset only changes launcher preferences, not your instance library.</p><div className="mt-4 flex flex-wrap gap-2"><button onClick={exportConfig} className={`${button} bg-[#414a35] text-[#e2edce]`}><Icon name="download" className="h-4 w-4" />Export JSON</button><button onClick={() => { if (confirmReset) { reset(); setConfirmReset(false); } else setConfirmReset(true); }} className={`${button} border border-white/15 text-[#efcfa0]`}>{confirmReset ? 'Confirm reset preferences' : 'Reset preferences'}</button>{confirmReset && <button onClick={() => setConfirmReset(false)} className={`${button} text-stone-300`}>Cancel</button>}</div></section>}
    </div>
  </div>;
}
function Modal({ title, children, close, wide = false, footer }: { title: string; children: React.ReactNode; close: () => void; wide?: boolean; footer?: React.ReactNode }) {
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
function InstanceEditor({ initial, instances, globalMemory, save, close, startTab = 'General' }: { initial?: Instance; instances: Instance[]; globalMemory: number; save: (item: Instance) => void; close: () => void; startTab?: string }) {
  const blank: Instance = { id: crypto.randomUUID(), name: '', version: '1.21.4', loader: 'Vanilla', mods: 0, kind: 'grass', last: 'Not played yet', group: 'Vanilla', backup: true };
  const [draft, setDraft] = useState<Instance>(() => ({ ...(initial || blank) }));
  const [tab, setTab] = useState(startTab);
  const [versionQuery, setVersionQuery] = useState('');
  const [error, setError] = useState('');
  const [dirty, setDirty] = useState(false);
  const [discard, setDiscard] = useState(false);
  const [showOld, setShowOld] = useState(false);
  const change = (values: Partial<Instance>) => { setDraft(d => ({ ...d, ...values })); setDirty(true); setDiscard(false); };
  const advanced = (key: string, value: string | boolean) => change({ advanced: { ...draft.advanced, [key]: value } });
  const versions = ['1.21.4', '1.21.1', '1.20.1', '1.19.2', ...(showOld ? ['1.16.5', '1.12.2', '1.8.9'] : [])];
  const duplicateName = instances.some(i => i.id !== initial?.id && i.name.toLowerCase() === draft.name.trim().toLowerCase());
  const incompatible = (draft.loader === 'NeoForge' && !/^1\.(20|21)\./.test(draft.version)) || (draft.loader === 'Fabric' && /^1\.(8|12)\./.test(draft.version));
  const minimumMiB = Number(draft.advanced?.minMemoryMiB ?? Number(draft.advanced?.minMemory || 0) * 1024);
  const maximumMiB = Math.round((draft.memory ?? globalMemory) * 1024);
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ format: 'flint-instance-v1', instance: draft }, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = 'flint-instance.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function importFile(file?: File) {
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error('Choose a JSON configuration smaller than 1 MB.');
      const parsed = JSON.parse(await file.text());
      const item = parsed.instance;
      if (parsed.format !== 'flint-instance-v1' || !item || typeof item.name !== 'string' || !/^\d+\.\d+(\.\d+)?$/.test(item.version) || !['Vanilla', 'Fabric', 'Forge', 'NeoForge'].includes(item.loader)) throw new Error('Choose a Flint instance JSON export, not a modpack archive.');
      const text = (key: string, max = 1000) => typeof item[key] === 'string' ? item[key].slice(0, max) : '';
      const contents: ContentEntry[] = Array.isArray(item.contents) ? item.contents.slice(0, 100).filter((c: ContentEntry) => c && typeof c.name === 'string' && contentCategories.some(category => category.type === c.type) && Number.isFinite(c.size) && c.size >= 0).map((c: ContentEntry) => ({ id: crypto.randomUUID(), name: c.name.slice(0, 160), type: c.type, size: c.size, enabled: c.enabled === true && (c.type !== 'mod' || item.loader !== 'Vanilla') })) : [];
      const importedAdvanced: Record<string, string | boolean> = {};
      for (const key of ['javaVersion', 'minMemory', 'minMemoryMiB', 'gameArgs', 'preLaunch', 'wrapper', 'postExit', 'workingDirectory', 'logLines', 'logTimestamps', 'closeConsole', 'javaChecks', 'backupKeep']) {
        const value = item.advanced?.[key];
        if (typeof value === 'string' || typeof value === 'boolean') importedAdvanced[key] = typeof value === 'string' ? value.slice(0, 1000) : value;
      }
      change({ name: text('name', 48), version: item.version, loader: item.loader, mods: 0, kind: instanceIcons.some(icon => icon.id === item.kind) ? item.kind : 'grass', group: text('group', 32) || 'Imported', notes: text('notes'), tags: text('tags', 100), loaderVersion: text('loaderVersion', 64), memory: Number.isFinite(item.memory) && item.memory >= 0.5 && item.memory <= 16 && Number.isInteger(item.memory * 1024) ? item.memory : undefined, javaPath: text('javaPath'), jvm: text('jvm'), resolution: ['Auto', '1280 × 720', '1920 × 1080', '2560 × 1440'].includes(item.resolution) ? item.resolution : undefined, fullscreen: item.fullscreen === true, server: text('server', 255), backup: item.backup !== false, console: ['Always', 'On crash', 'Never'].includes(item.console) ? item.console : undefined });
      change({ contents, advanced: importedAdvanced, mods: contents.filter(c => c.type === 'mod' && c.enabled).length });
      setError(''); setTab('General');
    } catch (e) { setError(e instanceof Error ? e.message : 'Unable to read this file.'); }
  }
  return <Modal wide title={initial ? 'Edit instance' : 'Add an instance'} close={() => dirty ? setDiscard(true) : close()} footer={<>
    {error && <p role="alert" className="mb-3 text-sm text-amber-200">{error}</p>}
    {discard ? <div className="flex flex-wrap items-center justify-between gap-3" role="alert"><div><p className="text-sm font-semibold text-[#f0d6ae]">You have unsaved changes</p><p className="mt-1 text-sm text-stone-300">Save them, discard them, or keep editing.</p></div><div className="flex flex-wrap gap-2"><button autoFocus onClick={() => setDiscard(false)} className={`${button} hover:bg-white/5`}>Keep editing</button><button onClick={close} className={`${button} border border-[#d9b18e]/30 text-[#f0c9ab] hover:bg-white/5`}>Discard</button><button form="instance-editor" type="submit" className={`${button} bg-[#b8d49b] text-[#25351e]`}>Save changes</button></div></div> :
      <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-stone-300">{dirty ? 'Unsaved changes · stored locally when saved' : 'Local configuration · game files are not modified'}</p><div className="flex gap-2"><button onClick={() => dirty ? setDiscard(true) : close()} className={`${button} hover:bg-white/5`}>Cancel</button><button form="instance-editor" type="submit" className={`${button} bg-[#b8d49b] text-[#25351e]`}><Icon name={initial ? 'check' : 'plus'} className="h-4 w-4" />{initial ? 'Save changes' : 'Create instance'}</button></div></div>}
  </>}>
    <div className="mb-5 flex items-center gap-4 rounded-xl border border-white/10 bg-[#23271f] p-4"><Block kind={draft.kind} className="h-14 w-14" /><div className="min-w-0 flex-1"><h3 className="truncate text-lg font-semibold">{draft.name.trim() || 'Your next adventure'}</h3><p className="mt-1 text-sm text-stone-300">{draft.version} · {draft.loader} · {memoryLabel(draft.memory ?? globalMemory)} {draft.memory !== undefined ? 'override' : 'default'}</p></div><span className="hidden rounded-full bg-white/5 px-3 py-1 text-xs text-[#e5c69b] sm:block">{initial ? 'Editing configuration' : 'New configuration'}</span></div>
    <div className="grid min-w-0 gap-5 md:grid-cols-[155px_minmax(0,1fr)]">
      <div role="tablist" aria-label="Instance customization" className="flex flex-wrap content-start gap-1 md:flex-col">{([{ label: 'General', icon: 'edit' }, { label: 'Game version', icon: 'box' }, { label: 'Mods & packs', icon: 'grid' }, { label: 'Worlds & files', icon: 'folder' }, { label: 'Java & memory', icon: 'settings' }, { label: 'Launch', icon: 'play' }, { label: 'Console & logs', icon: 'news' }, { label: 'Advanced', icon: 'settings' }, { label: 'Import / export', icon: 'download' }] as const).map(t => <button key={t.label} role="tab" aria-selected={tab === t.label} type="button" onClick={() => setTab(t.label)} className={`${button} justify-start ${tab === t.label ? 'bg-[#454a3a] text-[#f0d6ae]' : 'text-stone-300 hover:bg-white/5'}`}><Icon name={t.icon} className="h-4 w-4" />{t.label}</button>)}</div>
      <form id="instance-editor" className="min-w-0 space-y-5 [&>label]:block [&>label]:rounded-xl [&>label]:border [&>label]:border-white/10 [&>label]:bg-[#272c24] [&>label]:p-5 [&>div.grid]:rounded-xl [&>div.grid]:border [&>div.grid]:border-white/10 [&>div.grid]:bg-[#272c24] [&>div.grid]:p-5" onSubmit={event => { event.preventDefault(); if (!draft.name.trim() || duplicateName) { setTab('General'); setError(duplicateName ? 'Use a unique name so your instances are easy to tell apart.' : 'Give your instance a name.'); return; } if (incompatible) { setTab('Game version'); setError('This loader is not available for the selected Minecraft version.'); return; } if (!Number.isInteger(minimumMiB) || minimumMiB < 0 || minimumMiB > maximumMiB) { setTab('Java & memory'); setError('Minimum memory must be a whole MiB value between 0 and the maximum allocation.'); return; } save({ ...draft, advanced: { ...draft.advanced, minMemory: '', minMemoryMiB: String(minimumMiB) }, name: draft.name.trim(), group: draft.group.trim() || (draft.loader === 'Vanilla' ? 'Vanilla' : 'Modded'), mods: draft.loader === 'Vanilla' ? 0 : draft.mods, contents: draft.contents?.map(c => draft.loader === 'Vanilla' && c.type === 'mod' ? { ...c, enabled: false } : c) }); }}>
        {tab === 'General' && <>
          <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm">Instance name<input autoComplete="off" value={draft.name} maxLength={48} onChange={e => change({ name: e.target.value })} placeholder="My survival world" className={field} /></label><label className="text-sm">Group<input value={draft.group} maxLength={32} onChange={e => change({ group: e.target.value })} placeholder="Survival, Creative, Modded…" className={field} /></label></div>
          {duplicateName && <p className="text-sm text-amber-200">An instance already uses this name.</p>}
          <InstanceIconGallery value={draft.kind} change={kind => change({ kind })} />
          <label className="block text-sm">Tags<input value={draft.tags || ''} onChange={e => change({ tags: e.target.value })} maxLength={100} placeholder="survival, shaders, friends" className={field} /></label>
          <label className="block text-sm">Notes<textarea value={draft.notes || ''} onChange={e => change({ notes: e.target.value })} maxLength={1000} rows={3} placeholder="Server rules, pack notes, or a reminder for future you…" className={`${field} py-3`} /></label>
        </>}
        {tab === 'Game version' && <>
          <div><h3 className="text-sm font-semibold">Mod loader</h3><p className="mt-1 text-sm text-stone-300">Choose how this instance runs Minecraft.</p></div>
          <div className="grid grid-cols-2 gap-2">{[['Vanilla', 'Original game', 'grass'], ['Fabric', 'Lightweight modding', 'diamond'], ['Forge', 'Established modpacks', 'craft'], ['NeoForge', 'Modern Forge ecosystem', 'stone']].map(([loader, help, kind]) => <button key={loader} type="button" aria-pressed={draft.loader === loader} onClick={() => change({ loader, loaderVersion: '', group: loader === 'Vanilla' ? 'Vanilla' : 'Modded' })} className={`flex min-h-20 items-center gap-2 rounded-xl border p-3 text-left focus-visible:ring-2 focus-visible:ring-[#e6bc81] ${draft.loader === loader ? 'border-[#dfbf8f]/70 bg-[#424936]' : 'border-white/10 bg-black/10'}`}><Block kind={kind} className="h-8 w-8" /><span><span className="block text-sm font-medium">{loader}</span><span className="mt-1 block text-xs text-stone-300">{help}</span></span></button>)}</div>
          <div className="flex flex-wrap items-center gap-3"><label className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/15 px-3"><Icon name="search" className="h-4 w-4" /><input aria-label="Search Minecraft versions" value={versionQuery} onChange={e => setVersionQuery(e.target.value)} placeholder="Find a version…" className="min-h-11 w-full min-w-0 bg-transparent text-sm outline-none" /></label><label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={showOld} onChange={e => setShowOld(e.target.checked)} className="h-4 w-4 accent-[#dfbf8f]" />Older releases</label></div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{versions.filter(v => v.includes(versionQuery)).map(v => <button key={v} type="button" aria-pressed={draft.version === v} onClick={() => change({ version: v })} className={`${button} border ${draft.version === v ? 'border-[#dfbf8f] bg-[#424936] text-[#f0d6ae]' : 'border-white/10'}`}>{draft.version === v && <Icon name="check" className="h-4 w-4" />}{v}</button>)}</div>
          <p className="text-sm text-stone-300">Selected: {draft.version}. Curated release presets, not a live version catalog.</p>
          {draft.loader !== 'Vanilla' && <label className="block text-sm">Loader version override<input value={draft.loaderVersion || ''} maxLength={64} onChange={e => change({ loaderVersion: e.target.value })} placeholder="Automatic (recommended)" className={field} /><span className="mt-1 block text-xs text-stone-300">Saved only; native installation must resolve and verify compatibility.</span></label>}
          {incompatible && <p role="alert" className="text-sm text-amber-200">Choose a newer game version or a different loader.</p>}
          {initial && initial.version !== draft.version && <p className="text-sm text-amber-200">Changing versions may break existing worlds or mods. Back up before installing.</p>}
        </>}
        {(tab === 'Mods & packs' || tab === 'Worlds & files') && <InstanceContent key={tab} instance={draft} worlds={tab === 'Worlds & files'} change={change} />}
        {tab === 'Worlds & files' && <div className="space-y-4 rounded-xl border border-white/10 p-4"><div className="flex items-center justify-between gap-3"><div><h3 className="text-sm font-medium">Back up before version changes</h3><p className="mt-1 text-sm text-stone-300">Requested desktop behavior. No backups run here.</p></div><Toggle label="Instance backup preference" value={draft.backup !== false} change={backup => change({ backup })} /></div><label className="block text-sm">Backups to retain<select value={String(draft.advanced?.backupKeep || '5')} onChange={e => advanced('backupKeep', e.target.value)} className={field}>{['3', '5', '10', '20'].map(n => <option key={n}>{n}</option>)}</select></label></div>}
        {tab === 'Java & memory' && <>
          <section aria-labelledby="instance-memory-heading" className={`${settingsCard} space-y-5`}>
            <div className="flex items-center justify-between gap-4"><div><h3 id="instance-memory-heading" className="flex items-center gap-2 text-base font-semibold"><Icon name="settings" className="h-4 w-4 text-[#e5c69b]" />Memory allocation</h3><p className="mt-2 text-sm leading-6 text-stone-300">Override for this instance, or inherit the {Math.round(globalMemory * 1024).toLocaleString()} MiB launcher default.</p></div><Toggle label="Override instance memory" value={draft.memory !== undefined} change={value => change({ memory: value ? globalMemory : undefined })} /></div>
            {draft.memory !== undefined ? <div className="space-y-3 border-t border-white/10 pt-5"><h4 className="text-sm font-medium">Maximum memory <span className="ml-1 font-normal text-stone-300">· Java heap ceiling</span></h4><MemoryDial id="instance-memory" value={maximumMiB} change={mib => change({ memory: mib / 1024 })} /></div> : <p className="rounded-lg border border-white/10 bg-black/10 px-4 py-3 text-sm text-[#d4e2c5]">Using launcher default · {maximumMiB.toLocaleString()} MiB</p>}
            <div className="border-t border-white/10 pt-5"><div className="flex flex-wrap items-start justify-between gap-4"><div className="min-w-0 basis-[210px] flex-1"><label htmlFor="instance-min-memory" className="text-sm font-medium">Minimum memory</label><p id="minimum-memory-help" className="mt-2 text-sm leading-6 text-stone-300">Java’s starting heap (-Xms). It can grow up to the maximum. Use 0 for automatic.</p></div><div className="flex w-[140px] items-center gap-2 rounded-lg border border-white/15 bg-[#20261c] px-3 focus-within:ring-2 focus-within:ring-[#e6bc81]"><input id="instance-min-memory" aria-describedby="minimum-memory-help" type="number" min="0" max={maximumMiB} step="1" value={String(draft.advanced?.minMemoryMiB ?? minimumMiB)} onChange={e => advanced('minMemoryMiB', e.target.value)} className="min-h-12 w-full min-w-0 bg-transparent text-sm font-semibold tabular-nums outline-none" /><span className="text-xs text-[#e5c69b]">MiB</span></div></div></div>
          </section>
          <section className={`${settingsCard} space-y-4`}><div><h3 className="flex items-center gap-2 text-base font-semibold"><Icon name="folder" className="h-4 w-4 text-[#e5c69b]" />Java runtime</h3><p className="mt-2 text-sm leading-6 text-stone-300">Choose a runtime independently from memory allocation.</p></div><label className="block text-sm">Preferred Java version<select value={String(draft.advanced?.javaVersion || 'Auto')} onChange={e => advanced('javaVersion', e.target.value)} className={field}>{['Auto', 'Java 8', 'Java 17', 'Java 21'].map(v => <option key={v}>{v}</option>)}</select></label><label className="block text-sm">Java executable override<input value={draft.javaPath || ''} onChange={e => change({ javaPath: e.target.value })} maxLength={1000} placeholder="Inherit automatic Java selection" className={field} /><span className="mt-2 block text-xs text-stone-300">Optional local executable path. Validation requires the native launcher.</span></label></section>
          <section className={`${settingsCard} flex items-center justify-between gap-4`}><div><h3 className="text-sm font-semibold">Verify Java compatibility</h3><p className="mt-2 text-sm leading-6 text-stone-300">Request a native runtime check before launch.</p></div><Toggle label="Check Java compatibility" value={draft.advanced?.javaChecks !== false} change={v => advanced('javaChecks', v)} /></section>
          <section className={`${settingsCard} space-y-3`}><label htmlFor="instance-jvm" className="text-base font-semibold">Additional JVM arguments</label><p className="text-sm leading-6 text-stone-300">Advanced Java options. Memory flags -Xms and -Xmx belong in the controls above.</p><textarea id="instance-jvm" value={draft.jvm || ''} onChange={e => change({ jvm: e.target.value })} maxLength={1000} rows={3} placeholder="-XX:+UseG1GC" className={`${field} py-3 font-mono`} /><p className="text-xs text-stone-300">Configuration is stored locally. Nothing is executed in this preview.</p></section>
        </>}
        {tab === 'Launch' && <>
          <label className="block text-sm">Window resolution<select value={draft.resolution || ''} onChange={e => change({ resolution: e.target.value || undefined })} className={field}>{['', 'Auto', '1280 × 720', '1920 × 1080', '2560 × 1440'].map(v => <option key={v} value={v}>{v || 'Inherit launcher default'}</option>)}</select></label>
          <label className="block text-sm">Window mode<select value={draft.fullscreen === undefined ? 'inherit' : String(draft.fullscreen)} onChange={e => change({ fullscreen: e.target.value === 'inherit' ? undefined : e.target.value === 'true' })} className={field}><option value="inherit">Inherit launcher default</option><option value="false">Windowed</option><option value="true">Fullscreen</option></select></label>
          <label className="block text-sm">Quick-join server<input value={draft.server || ''} onChange={e => change({ server: e.target.value })} maxLength={255} placeholder="play.example.net:25565" className={field} /><span className="mt-1 block text-xs text-stone-300">Optional native launch preference. Does not connect in this preview.</span></label>
          <label className="block text-sm">Additional game arguments<input value={String(draft.advanced?.gameArgs || '')} onChange={e => advanced('gameArgs', e.target.value)} maxLength={1000} placeholder="Optional launch arguments" className={field} /><span className="mt-1 block text-xs text-stone-300">Saved only. Never enter account tokens or passwords.</span></label>
        </>}
        {tab === 'Console & logs' && <>
          <h3 className="text-base font-semibold">Console behavior</h3><label className="block text-sm">Show game console<select value={draft.console || ''} onChange={e => change({ console: e.target.value || undefined })} className={field}>{['', 'Always', 'On crash', 'Never'].map(v => <option key={v} value={v}>{v || 'Inherit launcher default'}</option>)}</select></label>
          <label className="block text-sm">Maximum retained log lines<select value={String(draft.advanced?.logLines || '10000')} onChange={e => advanced('logLines', e.target.value)} className={field}>{['1000', '5000', '10000', '50000'].map(v => <option key={v}>{v}</option>)}</select></label>
          {[['logTimestamps', 'Include timestamps'], ['closeConsole', 'Close console after a successful exit']].map(([key, label]) => <div key={key} className="flex items-center justify-between gap-4 rounded-lg bg-black/10 p-4"><span className="text-sm">{label}</span><Toggle label={label} value={draft.advanced?.[key] === true} change={v => advanced(key, v)} /></div>)}
          <div className="rounded-xl border border-dashed border-white/15 p-6 text-center"><Icon name="news" className="mx-auto mb-3 h-7 w-7 text-stone-300" /><p className="text-sm font-medium">No game process, no game logs.</p><p className="mt-2 text-sm leading-6 text-stone-300">Native game output and crash reports will need a connected desktop runtime. This preview does not create or read log files.</p></div>
        </>}
        {tab === 'Advanced' && <>
          <h3 className="text-base font-semibold">Custom commands & paths</h3><p className="rounded-lg border border-amber-200/20 bg-amber-950/20 p-3 text-sm leading-6 text-amber-100">Advanced configuration only. Commands are stored as plain text and are never executed by this preview. Don’t include secrets.</p>
          {[['workingDirectory', 'Working directory override', 'Inherit instance directory'], ['wrapper', 'Wrapper command', 'Optional command wrapping the Java process'], ['preLaunch', 'Pre-launch command', 'Optional command before game startup'], ['postExit', 'Post-exit command', 'Optional command after the game exits']].map(([key, label, placeholder]) => <label key={key} className="block text-sm">{label}<input value={String(draft.advanced?.[key] || '')} onChange={e => advanced(key, e.target.value)} maxLength={1000} placeholder={placeholder} className={`${field} font-mono`} /></label>)}
          <button type="button" onClick={() => change({ advanced: { ...draft.advanced, workingDirectory: '', wrapper: '', preLaunch: '', postExit: '' } })} className={`${button} border border-white/10 text-[#e5c69b]`}>Clear custom commands & path</button>
        </>}
        {tab === 'Import / export' && <>
          {!initial && <label className="block text-sm">Start from an existing configuration<select defaultValue="" onChange={e => { const source = instances.find(i => i.id === e.target.value); if (source) { change({ ...source, id: draft.id, name: `${source.name} (copy)`, mods: (source.contents || []).filter(c => c.type === 'mod' && c.enabled).length, last: 'Not played yet' }); setTab('General'); } }} className={field}><option value="" disabled>Choose an instance to copy…</option>{instances.map(i => <option key={i.id} value={i.id}>{i.name} · {i.loader} {i.version}</option>)}</select></label>}
          <div className="rounded-xl border border-dashed border-[#dfbf8f]/35 bg-black/10 p-5"><Icon name="folder" className="mb-3 text-[#e5c69b]" /><h3 className="text-sm font-semibold">Import a Flint configuration</h3><p className="my-3 text-sm leading-6 text-stone-300">Choose an exported .json file. Imports settings only, not mods, saves, ZIP files, or .mrpack archives.</p><input type="file" accept=".json,application/json" aria-label="Import Flint instance configuration" onChange={e => { void importFile(e.target.files?.[0]); e.target.value = ''; }} className="min-h-11 w-full text-sm file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-[#454c39] file:px-3 file:text-[#f0d6ae]" /></div>
          <button type="button" onClick={download} className={`${button} bg-white/5 text-[#e5c69b]`}><Icon name="download" className="h-4 w-4" />Export this configuration</button>
          <p className="text-sm leading-6 text-stone-300">Import/export preserves launch preferences and registered file metadata. File contents aren’t included. Imported mod counts reflect enabled metadata entries, not installed files.</p>
        </>}
      </form>
    </div>
  </Modal>;
}
function InstancePicker({ instances, selected, change, manage }: {
  instances: Instance[]; selected: Instance; change: (id: string) => void; manage: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const matches = instances.filter(item => `${item.name} ${item.version} ${item.loader}`.toLowerCase().includes(query.toLowerCase()));
  function close(restore = false) { setOpen(false); if (restore) trigger.current?.focus(); }
  function choose(item: Instance) { change(item.id); close(true); }
  function show() { setQuery(''); setActive(Math.max(0, instances.findIndex(item => item.id === selected.id))); setOpen(true); }
  useEffect(() => {
    if (!open) return;
    searchInput.current?.focus();
    function outside(event: PointerEvent) { if (!root.current?.contains(event.target as Node)) setOpen(false); }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  useEffect(() => {
    if (open) root.current?.querySelector(`#instance-option-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);
  return <div ref={root} className="relative" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false); }}
    onKeyDown={event => { if (event.key === 'Escape' && open) { event.preventDefault(); event.stopPropagation(); close(true); } }}>
    <button ref={trigger} id="launch-instance" type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? 'instance-picker' : undefined} aria-describedby="launch-instance-details"
      onClick={() => open ? close() : show()} onKeyDown={event => { if (event.key === 'ArrowUp' || event.key === 'ArrowDown') { event.preventDefault(); show(); } }}
      className={`flex min-h-11 w-full items-center gap-3 rounded-lg border py-2.5 pr-3 pl-3 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6bc81] ${open ? 'border-[#dfbf8f]/70 bg-[#414938]' : 'border-[#b8c3a1]/30 bg-[#363c30] hover:border-[#dfbf8f]/60 hover:bg-[#3e4636]'}`}>
      <span className="min-w-0 flex-1 truncate">{selected.name}</span><span className="border-l border-white/15 pl-3 text-[#e5c69b]"><Icon name="chevron" className={`h-4 w-4 ${open ? '-rotate-90' : 'rotate-90'}`} /></span>
    </button>
    {open && <div id="instance-picker" role="dialog" aria-label="Choose a launch instance" className="absolute bottom-full left-0 z-30 mb-3 w-[min(420px,calc(100vw-40px))] overflow-hidden rounded-xl border border-[#b9c49f]/25 bg-[#292e26] shadow-[0_16px_60px_#0009]">
      <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3"><h2 className="text-sm font-semibold text-stone-100">Choose your instance</h2><span className="text-xs text-stone-300">{instances.length} instances</span></div>
      <div className="mx-3 mb-3 flex items-center gap-2 rounded-lg border border-white/15 bg-[#20251e] px-3 text-stone-300 focus-within:ring-2 focus-within:ring-[#e6bc81]">
        <Icon name="search" className="h-4 w-4" />
        <input ref={searchInput} role="combobox" aria-label="Search instances by name, version, or loader" aria-expanded="true" aria-autocomplete="list" aria-controls="launch-instance-options" aria-activedescendant={matches[active] ? `instance-option-${active}` : undefined}
          value={query} onChange={event => { setQuery(event.target.value); setActive(0); }} placeholder="Name, version, or loader…" className="min-h-11 min-w-0 flex-1 bg-transparent text-sm text-stone-100 outline-none placeholder:text-stone-300"
          onKeyDown={event => {
            if (event.key === 'ArrowDown') { event.preventDefault(); setActive(n => Math.max(0, Math.min(n + 1, matches.length - 1))); }
            if (event.key === 'ArrowUp') { event.preventDefault(); setActive(n => Math.max(n - 1, 0)); }
            if (event.key === 'Enter') { event.preventDefault(); if (matches[active]) choose(matches[active]); }
          }} />
      </div>
      <div id="launch-instance-options" role="listbox" aria-label="Available launch instances" className="max-h-[min(340px,38dvh)] space-y-1 overflow-y-auto border-y border-white/10 p-2">
        {matches.map((item, index) => <div key={item.id} id={`instance-option-${index}`} role="option" aria-selected={item.id === selected.id}
          onMouseDown={event => event.preventDefault()} onMouseMove={() => setActive(index)} onClick={() => choose(item)}
          className={`flex min-h-[58px] cursor-pointer items-center gap-2.5 rounded-lg border px-2.5 py-1.5 ${active === index ? 'border-[#d2b286]/35 bg-[#424a36]' : 'border-transparent hover:bg-white/5'}`}>
          <span className="rounded-lg bg-black/15 p-1"><Block kind={item.kind} className="h-8 w-8" /></span>
          <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-stone-100">{item.name}</span><span className="mt-1 block text-xs text-stone-300">{item.version} · {item.loader}{item.mods > 0 ? ` · ${item.mods} mods` : ''}</span></span>
          {item.id === selected.id && <span className="flex flex-col items-center gap-1 text-[#edd1a5]"><Icon name="check" className="h-4 w-4" /><span className="text-xs">Selected</span></span>}
        </div>)}
        {!matches.length && <p role="status" className="px-4 py-8 text-center text-sm text-stone-300">No matching instances. Try a different name or version.</p>}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-1 px-3 py-2"><span className="text-xs text-stone-300">↑ ↓ Navigate · Enter select</span><button onClick={() => { close(); manage(); }} className={`${button} text-xs text-[#edd1a5] hover:bg-white/5`}>Manage instances<Icon name="chevron" className="h-3.5 w-3.5" /></button></div>
    </div>}
  </div>;
}
const launcherPages = [
  { id: 'Play', title: 'Home', icon: 'home' },
  { id: 'Instances', title: 'Instances', icon: 'grid' },
  { id: 'Modpacks', title: 'Modpacks', icon: 'box' },
  { id: 'Activity', title: 'Activity', icon: 'clock' },
  { id: 'Settings', title: 'Settings', icon: 'settings' },
] as const;
type Activity = { id: string; name: string; detail: string; time: string; icon: 'download' | 'plus' | 'edit' | 'copy' };

export default function App() {
  const [view, setView] = useState(() => {
    const saved = readLocal('flint-preferences', preferenceDefaults);
    const page = String(saved.startPage || 'Play');
    return launcherPages.some(item => item.id === page) ? page : 'Play';
  });
  const [preferences, setPreferences] = useState<Record<string, string | boolean>>(() => ({ ...preferenceDefaults, ...readLocal('flint-preferences', {}) }));
  const [instances, setInstances] = useState<Instance[]>(() => readLocal('flint-instances', defaults));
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
  const [article, setArticle] = useState<typeof updates[number] | null>(null);
  const [readUpdates, setReadUpdates] = useState<string[]>(() => readLocal('flint-read-updates', []));
  function openArticle(item: typeof updates[number]) {
    setArticle(item);
    const next = readUpdates.includes(item.id) ? readUpdates : [...readUpdates, item.id];
    setReadUpdates(next);
    try { localStorage.setItem('flint-read-updates', JSON.stringify(next)); } catch { /* Reading still works without storage. */ }
  }
  const selected = instances.find(i => i.id === selectedId) || instances[0];
  const launchMemory = selected.memory ?? memory;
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
  function exportConfig() {
    const blob = new Blob([JSON.stringify({ application: 'Flint', version: '0.2.0', instances, preferences, memory, checks }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'flint-configuration.json'; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice('Your settings are ready to download. No sign-in details are included.');
  }
  useEffect(() => {
    try {
      localStorage.setItem('flint-instances', JSON.stringify(instances));
      localStorage.setItem('flint-memory', JSON.stringify(memory));
      localStorage.setItem('flint-checks', JSON.stringify(checks));
    } catch { setNotice('Local storage unavailable. Changes will last for this session.'); }
  }, [instances, memory, checks]);
  useEffect(() => { if (!notice) return; const t = setTimeout(() => setNotice(''), 4500); return () => clearTimeout(t); }, [notice]);
  const visible = instances.filter(i => `${i.name} ${i.group} ${i.tags || ''} ${i.loader} ${i.version}`.toLowerCase().includes(search.trim().toLowerCase()) && (libraryGroup === 'All' || i.group === libraryGroup) && (libraryLoader === 'All' || i.loader === libraryLoader)).sort((a, b) => librarySort === 'version' ? b.version.localeCompare(a.version, undefined, { numeric: true }) || a.name.localeCompare(b.name) : librarySort === 'memory' ? (b.memory ?? memory) - (a.memory ?? memory) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name));
  const navigate = (next: string) => setView(next);
  function create() { setEditingId(null); setEditorTab('General'); setModal('create'); }
  function openEditor(id: string, tab = 'General') { setEditingId(id); setEditorTab(tab); setModal('edit'); }
  function edit() { openEditor(selected.id); }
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
  return <div className={`flint-shell ${preferences.reducedMotion ? '[&_*]:!transition-none [&_*]:!animate-none' : ''}`}>
    <aside className="flint-sidebar">
      <button className="flint-brand" aria-label="Flint home" title="Back to home" onClick={() => navigate('Play')}><span className="brand-mark"><svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0" aria-hidden="true"><path fill="#e4bd85" d="m13 1 6 7-3 4 5 5-9 6-9-6 4-7 3 3Z" /><path fill="#a47e50" d="m12 7 2 4-3 6 5 1-4 3-6-5 3-3 1 2Z" /></svg></span><span><strong>flint<span className="text-[#e4bd85]">.</span></strong></span></button>
      <nav aria-label="Launcher navigation" className="flint-navigation">
        {launcherPages.map((page, index) => <button key={page.id} onClick={() => navigate(page.id)} aria-label={page.title} aria-current={view === page.id ? 'page' : undefined} title={`${page.title} · Alt+${index < 4 ? index + 1 : ','}`}><Icon name={page.icon} className="h-[17px] w-[17px]" /><span>{page.title}</span>{page.id === 'Instances' && <small>{instances.length}</small>}</button>)}
      </nav>
      <button onClick={create} className="flint-new" title="New instance" aria-label="New instance"><Icon name="plus" className="h-4 w-4" /><span>New instance</span></button>
      <div className="sidebar-spacer" />
      <button className="flint-profile" onClick={() => setModal('account')} aria-label="Steve, local profile" title="Steve · Local profile"><span className="profile-avatar">S</span><span><strong>Steve</strong><small>Local profile</small></span><Icon name="chevron" className="h-3.5 w-3.5" /></button>
    </aside>
    <div className="flint-workspace">
      <main ref={workspace} className="workspace-scroll" aria-label={pageTitle}>
        <div hidden={view !== 'Modpacks'} className="workspace-content">
          <div className="page-heading"><h1>Modpacks</h1><p>Search community packs and download a compatible release.</p></div>
          <PackBrowser active={view === 'Modpacks'} open={setSelectedPack} />
        </div>
        {view === 'Play' && <div className="workspace-content">
          <h1 className="sr-only">Home</h1>
          <section className="overview-target" aria-labelledby="overview-target-heading">
            <div className="overview-target-main"><span className="instance-art overview-art"><Block kind={selected.kind} className="h-9 w-9" /></span><div className="min-w-0"><p className="text-xs font-medium text-[#c7d6bc]">Selected to play</p><h2 id="overview-target-heading" className="mt-0.5 truncate text-lg font-semibold tracking-tight" title={selected.name}>{selected.name}</h2><p className="mt-0.5 text-sm text-[#bfc9b4]">{selected.version} · {selected.loader} · {memoryLabel(launchMemory)} RAM</p></div></div>
            <div className="overview-target-tools"><button onClick={() => openEditor(selected.id, 'Mods & packs')} className="flint-action"><Icon name="box" className="h-4 w-4" /> Mods & packs</button><button onClick={() => openEditor(selected.id, 'Worlds & files')} className="flint-action"><Icon name="folder" className="h-4 w-4" /> Worlds & files</button></div>
          </section>
          <section className="overview-noticeboard" aria-labelledby="news-heading">
            <div className="notice-heading"><div><h2 id="news-heading">Noticeboard</h2><p>Curated Minecraft updates and launcher notes.</p></div>{updates.some(item => !readUpdates.includes(item.id)) && <button className="flint-action" onClick={() => { setReadUpdates(updates.map(u => u.id)); try { localStorage.setItem('flint-read-updates', JSON.stringify(updates.map(u => u.id))); } catch { /* Session state remains available. */ } }}><Icon name="check" className="h-4 w-4" /> Mark all as read</button>}</div>
            <div aria-label="Filter updates" className="news-filters">{([{ label: 'All updates', icon: 'layers' }, { label: 'Minecraft', icon: 'box' }, { label: 'Launcher', icon: 'news' }, { label: 'Guides', icon: 'book' }] as const).map(category => <button key={category.label} type="button" aria-pressed={newsFilter === category.label} onClick={() => setNewsFilter(category.label)}><IconLabel icon={category.icon}>{category.label}</IconLabel></button>)}</div>
            <div className={`notice-grid ${newsFilter !== 'All updates' ? 'notice-grid-filtered' : ''}`}>
              {(newsFilter === 'All updates' || newsFilter === 'Minecraft') && <button className="notice-feature" onClick={() => openArticle(updates[0])}>
                <NewsArtwork /><span className="notice-fade" /><span className="notice-feature-copy"><span className="flint-eyebrow">{!readUpdates.includes(updates[0].id) && <span className="flint-dot" />}{updates[0].label} <span className="news-date">{updates[0].date}</span></span><strong>{updates[0].title}</strong><span>{updates[0].summary}</span><span className="notice-read">Read release notes <Icon name="chevron" className="h-4 w-4" /></span></span>
              </button>}
              {newsFilter !== 'Minecraft' && <div className="notice-list">{updates.slice(1).filter(u => newsFilter === 'All updates' || u.category === newsFilter).map(item => <button key={item.id} onClick={() => openArticle(item)} className="notice-item"><span className={`notice-icon ${item.category === 'Guides' ? 'notice-icon-guide' : ''}`}><Icon name={item.category === 'Launcher' ? 'news' : 'book'} /></span><span className="min-w-0 flex-1"><span className="flint-eyebrow">{!readUpdates.includes(item.id) && <span className="flint-dot" />}{item.label}</span><strong>{item.title}</strong><span>{item.summary}</span></span><Icon name="chevron" className="h-4 w-4 text-[#e2be8e]" /></button>)}</div>}
            </div>
          </section>
        </div>}
        {view === 'Instances' && <div className="workspace-content">
          <div className="page-heading"><h1>Instances</h1><p>Manage your Minecraft setups. Editing one won’t change your play selection.</p></div>
          <div className="library-controls catalog-controls"><label className="catalog-search"><Icon name="search" className="h-4 w-4" /><input type="search" aria-label="Search instances" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, version, or tag…" /></label><div className="catalog-filters">
            <label><IconLabel icon="folder">Group</IconLabel><select value={libraryGroup} onChange={e => setLibraryGroup(e.target.value)}><option value="All">All groups</option>{[...new Set(instances.map(i => i.group))].sort().filter(group => group !== 'All').map(group => <option key={group}>{group}</option>)}</select></label>
            <label><IconLabel icon="cpu">Loader</IconLabel><select value={libraryLoader} onChange={e => setLibraryLoader(e.target.value)}><option value="All">All loaders</option>{[...new Set(instances.map(i => i.loader))].sort().map(loader => <option key={loader}>{loader}</option>)}</select></label>
            <label><IconLabel icon="sort">Sort by</IconLabel><select value={librarySort} onChange={e => setLibrarySort(e.target.value)}><option value="name">Name A–Z</option><option value="version">Game version</option><option value="memory">Memory allocation</option></select></label>
          </div></div>
          <div className="catalog-heading"><h2>Library</h2><span role="status">{visible.length} of {instances.length}</span>{(search || libraryGroup !== 'All' || libraryLoader !== 'All') && <button className="flint-action catalog-reset" onClick={() => { setSearch(''); setLibraryGroup('All'); setLibraryLoader('All'); }}>Clear filters</button>}</div>
          <div className="library-table"><div className="library-table-head" aria-hidden="true"><span>Instance</span><span className="library-group">Group</span><span className="library-memory">Memory</span><span>Actions</span></div>
            {visible.map(item => <InstanceRow key={item.id} item={item} current={selected.id === item.id} memory={memory} edit={() => openEditor(item.id)} duplicate={() => duplicate(item)} />)}
            {!visible.length && <div className="pack-empty"><Icon name="search" /><h3>No matching instances</h3><p>Try a different name or clear your filters.</p></div>}
          </div>
        </div>}
        {view === 'Activity' && <div className="workspace-content">
          <div className="page-heading"><h1>Activity</h1><p>Downloads and changes from this session.</p></div>
          {logs.length ? <div className="activity-list" aria-label="Session activity">{logs.map(log => <div key={log.id} className="activity-row"><span className="notice-icon notice-icon-guide"><Icon name={log.icon} className="h-4 w-4" /></span><div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold">{log.name}</p><p className="mt-1 break-words text-sm text-[#b9bdb1]">{log.detail}</p></div><span className="shrink-0 text-xs text-[#b9bdb1]">{log.time}</span></div>)}</div> : <div className="pack-empty"><Icon name="clock" /><h2>No activity yet</h2><p>When you download a modpack or save an instance, it will appear here.</p><button className="flint-action" onClick={() => navigate('Modpacks')}>Browse modpacks <Icon name="chevron" className="h-4 w-4" /></button></div>}
        </div>}
        {view === 'Settings' && <div className="workspace-content"><div className="page-heading"><p className="flint-eyebrow"><Icon name="sliders" className="h-4 w-4" /> Preferences</p><h1>Launcher settings</h1><p>Change defaults for this device. Settings save automatically.</p></div><SettingsPanel preferences={preferences} update={(key, value) => setPreferences(p => ({ ...p, [key]: value }))} memory={memory} setMemory={setMemory} checks={checks} setChecks={setChecks} account={() => setModal('account')} exportConfig={exportConfig} reset={() => { setPreferences({ ...preferenceDefaults }); setMemory(4); setChecks(true); setNotice('Launcher preferences reset. Your instances were kept.'); }} /></div>}
      </main>
      <footer className="launch-dock" aria-label="Minecraft launch controls">
        <span className="instance-art dock-art"><Block kind={selected.kind} className="h-9 w-9" /></span>
        <div className="dock-picker"><label htmlFor="launch-instance" className="flint-eyebrow">What would you like to play?</label><InstancePicker instances={instances} selected={selected} change={setSelectedId} manage={() => navigate('Instances')} /><p id="launch-instance-details">{selected.loader} {selected.version} · {memoryLabel(launchMemory)} RAM</p></div>
        <button onClick={edit} aria-label={`Edit ${selected.name}`} title="Edit launch instance" className="flint-action dock-edit"><Icon name="edit" className="h-4 w-4" /><span>Edit instance</span></button>
        <button onClick={() => setModal('launch')} className="flint-action flint-primary dock-play"><Icon name="play" className="h-4 w-4 fill-current" /><span>Play</span><small>Preview</small></button>
      </footer>
    </div>
    {notice && <div role="status" className="flint-toast"><Icon name="check" className="h-4 w-4" />{notice}</div>}
    {selectedPack && <Modal title={selectedPack.pack.title} close={() => setSelectedPack(null)}><PackDetails selection={selectedPack} downloaded={(name, file) => record(name, `Sent ${file} to browser downloads`, 'download')} /></Modal>}
    {article && <Modal title={article.title} close={() => setArticle(null)}><div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#e5c69b]"><span>{article.label}</span><span className="text-stone-300">· {article.date}</span></div><div className="space-y-4">{article.paragraphs.map(p => <p key={p} className="text-sm leading-6 text-stone-200">{p}</p>)}</div>{article.link ? <a href={article.link} target="_blank" rel="noreferrer" className={`${button} mt-6 w-full bg-[#dfbf8f] text-[#2c3025]`}>Official Minecraft release notes<Icon name="chevron" className="h-4 w-4" /></a> : <button onClick={() => { const next = article.category === 'Guides' ? 'Settings' : 'Instances'; setArticle(null); navigate(next); }} className={`${button} mt-6 w-full bg-[#dfbf8f] text-[#2c3025]`}>{article.category === 'Guides' ? 'Open memory settings' : 'Manage instances'}<Icon name="chevron" className="h-4 w-4" /></button>}</Modal>}
    {(modal === 'create' || modal === 'edit') && <InstanceEditor initial={modal === 'edit' ? instances.find(i => i.id === editingId) : undefined} startTab={editorTab} instances={instances} globalMemory={memory} close={() => setModal(null)} save={item => {
      setInstances(modal === 'edit' ? instances.map(i => i.id === item.id ? item : i) : [...instances, item]);
      setModal(null); setNotice('All saved. Your play selection hasn’t changed.');
      record(item.name, modal === 'edit' ? 'Saved your changes' : 'Created a new instance', modal === 'edit' ? 'edit' : 'plus');
    }} />}
    {modal === 'launch' && <Modal title="A quick note before you play" close={() => setModal(null)}><div className="flex items-center gap-4 rounded-xl bg-black/15 p-4"><Block kind={selected.kind} /><div><p className="text-base font-semibold">{selected.name}</p><p className="mt-1 text-sm text-stone-300">{selected.loader} {selected.version}</p></div></div>{checks && <div className="my-5 space-y-3">{['Your instance settings are saved', `${memoryLabel(launchMemory)} RAM selected`].map(t => <p key={t} className="flex items-center gap-2 text-sm text-stone-200"><Icon name="check" className="h-4 w-4 text-[#c5d8a8]" />{t}</p>)}</div>}<p className="my-5 text-sm leading-6 text-stone-300">You’re trying Flint in your browser, so we can’t start Minecraft here. Playing needs a desktop launcher with Java and Microsoft sign-in. No game has started.</p><button onClick={() => setModal(null)} className={`${button} w-full bg-[#b8d49b] text-[#25351e]`}>Got it, back to Flint</button></Modal>}
    {modal === 'account' && <Modal title="Hello, Steve." close={() => setModal(null)}><p className="text-base font-semibold">Steve <span className="ml-2 rounded bg-white/10 px-2 py-1 text-xs font-normal">Local profile</span></p><p className="my-5 text-sm leading-6 text-stone-300">This is a local profile, not a Minecraft sign-in. Microsoft sign-in isn’t available here yet, and we don’t collect passwords. Your instances and settings stay on this device.</p><button onClick={() => setModal(null)} className={`${button} w-full bg-[#dfbf8f] text-[#2c3025]`}>Got it</button></Modal>}
  </div>;
}
