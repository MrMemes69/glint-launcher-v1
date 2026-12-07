import { BlockIcon } from '../../components/BlockIcon';
import { Icon } from '../../components/Icon';
import { memoryLabel } from '../../styles';
import type { Instance } from '../../types';

export function SelectedInstanceBanner({ selected, launchMemory, openEditor }: {
  selected: Instance;
  launchMemory: number;
  openEditor: (id: string, tab: string) => void;
}) {
  return <section className="overview-target" aria-labelledby="overview-target-heading">
    <div className="overview-target-main"><span className="instance-art overview-art"><BlockIcon kind={selected.kind} className="h-9 w-9" /></span><div className="min-w-0"><p className="text-xs font-medium text-[#c7d6bc]">Selected to play</p><h2 id="overview-target-heading" className="mt-0.5 truncate text-lg font-semibold tracking-tight" title={selected.name}>{selected.name}</h2><p className="mt-0.5 text-sm text-[#bfc9b4]">{selected.version} · {selected.loader} · {memoryLabel(launchMemory)} RAM</p></div></div>
    <div className="overview-target-tools"><button onClick={() => openEditor(selected.id, 'Mods & packs')} className="flint-action"><Icon name="box" className="h-4 w-4" /> Mods & packs</button><button onClick={() => openEditor(selected.id, 'Worlds & files')} className="flint-action"><Icon name="folder" className="h-4 w-4" /> Worlds & files</button></div>
  </section>;
}
