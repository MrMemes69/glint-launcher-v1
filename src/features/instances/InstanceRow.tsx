import { BlockIcon } from '../../components/BlockIcon';
import { Icon } from '../../components/Icon';
import { memoryLabel } from '../../styles';
import type { Instance } from '../../types';

export function InstanceRow({ item, current, memory, edit, duplicate }: { item: Instance; current: boolean; memory: number; edit: () => void; duplicate: () => void }) {
  return <div className={`library-row ${current ? 'library-row-current' : ''}`}>
    <div className="library-identity">
      <span className="instance-art"><BlockIcon kind={item.kind} className="h-9 w-9" /></span><span className="min-w-0"><span className="block truncate text-sm font-semibold" title={item.name}>{item.name}</span><span className="mt-1 block text-xs text-[#b9bdb1]">{item.loader} · {item.version}{item.mods > 0 ? ` · ${item.mods} mods` : ''}</span></span>
    </div>
    <p className="library-group truncate text-sm text-[#b9bdb1]" title={item.group}>{item.group}</p>
    <div className="library-memory"><p className="text-sm tabular-nums">{memoryLabel(item.memory ?? memory)}</p>{current && <p className="mt-1 text-xs text-[#c8dfb4]">Launch target</p>}</div>
    <div className="library-actions"><button onClick={edit} aria-label={`Edit ${item.name}`} className="flint-action"><Icon name="edit" className="h-4 w-4" /><span>Edit</span></button><button onClick={duplicate} aria-label={`Duplicate ${item.name}`} title="Duplicate configuration" className="flint-action square-action"><Icon name="copy" className="h-4 w-4" /></button></div>
  </div>;
}
