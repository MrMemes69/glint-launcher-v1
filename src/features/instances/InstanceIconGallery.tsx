import { useState } from 'react';
import { BlockIcon } from '../../components/BlockIcon';
import { Icon } from '../../components/Icon';
import { instanceIcons } from '../../data/launcher';

export function InstanceIconGallery({ value, change }: { value: string; change: (kind: string) => void }) {
  const [category, setCategory] = useState('All icons');
  const chosen = instanceIcons.find(item => item.id === value) || instanceIcons[0];
  return <fieldset className="rounded-xl border border-white/10 bg-[#23271f] p-4">
    <legend className="px-2 text-sm font-semibold">Choose an instance icon</legend>
    <div className="mb-4 flex items-center gap-4 rounded-xl bg-[#343c2c] p-3">
      <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#20271b]"><BlockIcon kind={value} className="h-16 w-16" /></span>
      <div><p className="text-xs font-medium tracking-wider text-[#e5c69b]">SELECTED ICON</p><p className="mt-1 text-base font-semibold">{chosen.name}</p><p className="mt-1 text-sm text-stone-300">Used in your library and launch picker.</p></div>
    </div>
    <div aria-label="Icon categories" className="mb-3 flex flex-wrap gap-1">{['All icons', 'Blocks', 'Treasures', 'Equipment'].map(label => <button key={label} type="button" aria-pressed={category === label} onClick={() => setCategory(label)} className={`min-h-11 rounded-lg px-3 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6bc81] ${category === label ? 'bg-[#454d38] text-[#f0d6ae]' : 'text-stone-300 hover:bg-white/5'}`}>{label}</button>)}</div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{instanceIcons.filter(item => category === 'All icons' || item.category === category).map(item => <button key={item.id} type="button" aria-label={`Use ${item.name} icon`} aria-pressed={value === item.id} onClick={() => change(item.id)} className={`relative flex min-h-[130px] flex-col items-center justify-center gap-2 rounded-xl border px-2 py-3 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6bc81] ${value === item.id ? 'border-[#dfbf8f] bg-[#404936] shadow-[inset_0_0_0_1px_#dfbf8f33]' : 'border-white/[0.08] bg-[#2c3226] hover:border-[#adb997]/50 hover:bg-[#353e2d]'}`}>
      {value === item.id && <span className="absolute top-2 right-2 rounded-full bg-[#dfbf8f] p-0.5 text-[#293222]"><Icon name="check" className="h-3 w-3" /></span>}
      <BlockIcon kind={item.id} className="h-14 w-14" /><span className="text-sm font-medium">{item.name}</span><span className="text-xs text-stone-300">{item.hint}</span>
    </button>)}</div>
  </fieldset>;
}
