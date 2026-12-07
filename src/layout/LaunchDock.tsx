import { BlockIcon } from '../components/BlockIcon';
import { Icon } from '../components/Icon';
import { InstancePicker } from '../features/instances/InstancePicker';
import { memoryLabel } from '../styles';
import type { Instance } from '../types';

export function LaunchDock({ instances, selected, launchMemory, changeInstance, manageInstances, editInstance, previewLaunch }: {
  instances: Instance[];
  selected: Instance;
  launchMemory: number;
  changeInstance: (id: string) => void;
  manageInstances: () => void;
  editInstance: () => void;
  previewLaunch: () => void;
}) {
  return <footer className="launch-dock" aria-label="Minecraft launch controls">
    <span className="instance-art dock-art"><BlockIcon kind={selected.kind} className="h-9 w-9" /></span>
    <div className="dock-picker"><label htmlFor="launch-instance" className="flint-eyebrow">What would you like to play?</label><InstancePicker instances={instances} selected={selected} change={changeInstance} manage={manageInstances} /><p id="launch-instance-details">{selected.loader} {selected.version} · {memoryLabel(launchMemory)} RAM</p></div>
    <button onClick={editInstance} aria-label={`Edit ${selected.name}`} title="Edit launch instance" className="flint-action dock-edit"><Icon name="edit" className="h-4 w-4" /><span>Edit instance</span></button>
    <button onClick={previewLaunch} className="flint-action flint-primary dock-play"><Icon name="play" className="h-4 w-4 fill-current" /><span>Play</span><small>Preview</small></button>
  </footer>;
}
