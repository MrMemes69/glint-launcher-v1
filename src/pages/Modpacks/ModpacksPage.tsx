import { PackBrowser } from '../../features/modpacks/PackBrowser';
import type { PackSelection } from '../../features/modpacks/types';

export function ModpacksPage({ active, openPack }: { active: boolean; openPack: (selection: PackSelection) => void }) {
  return <div className="workspace-content">
    <div className="page-heading"><h1>Modpacks</h1><p>Search community packs and download a compatible release.</p></div>
    <PackBrowser active={active} open={openPack} />
  </div>;
}
