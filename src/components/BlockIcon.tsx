import { instanceIcons } from '../data/launcher';

export function BlockIcon({ kind = 'grass', className = '' }: { kind?: string; className?: string }) {
  const id = instanceIcons.some(item => item.id === kind) ? kind : 'grass';
  return <svg viewBox="0 0 64 64" className={`h-12 w-12 shrink-0 ${className}`} aria-hidden="true"><use href={`/brand/instance-icons.svg#${id}`} /></svg>;
}
