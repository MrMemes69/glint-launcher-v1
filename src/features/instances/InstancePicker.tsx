import { useEffect, useRef, useState } from 'react';
import { BlockIcon } from '../../components/BlockIcon';
import { Icon } from '../../components/Icon';
import { button } from '../../styles';
import type { Instance } from '../../types';

export function InstancePicker({ instances, selected, change, manage }: {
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
          <span className="rounded-lg bg-black/15 p-1"><BlockIcon kind={item.kind} className="h-8 w-8" /></span>
          <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-stone-100">{item.name}</span><span className="mt-1 block text-xs text-stone-300">{item.version} · {item.loader}{item.mods > 0 ? ` · ${item.mods} mods` : ''}</span></span>
          {item.id === selected.id && <span className="flex flex-col items-center gap-1 text-[#edd1a5]"><Icon name="check" className="h-4 w-4" /><span className="text-xs">Selected</span></span>}
        </div>)}
        {!matches.length && <p role="status" className="px-4 py-8 text-center text-sm text-stone-300">No matching instances. Try a different name or version.</p>}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-1 px-3 py-2"><span className="text-xs text-stone-300">↑ ↓ Navigate · Enter select</span><button onClick={() => { close(); manage(); }} className={`${button} text-xs text-[#edd1a5] hover:bg-white/5`}>Manage instances<Icon name="chevron" className="h-3.5 w-3.5" /></button></div>
    </div>}
  </div>;
}
