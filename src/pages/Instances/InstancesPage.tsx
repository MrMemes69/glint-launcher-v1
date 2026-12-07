import { Icon, IconLabel } from '../../components/Icon';
import { InstanceRow } from '../../features/instances/InstanceRow';
import type { Instance } from '../../types';

export function InstancesPage({ instances, visible, selectedId, memory, search, setSearch, libraryGroup, setLibraryGroup, libraryLoader, setLibraryLoader, librarySort, setLibrarySort, clearFilters, openEditor, duplicate }: {
  instances: Instance[];
  visible: Instance[];
  selectedId: string;
  memory: number;
  search: string;
  setSearch: (value: string) => void;
  libraryGroup: string;
  setLibraryGroup: (value: string) => void;
  libraryLoader: string;
  setLibraryLoader: (value: string) => void;
  librarySort: string;
  setLibrarySort: (value: string) => void;
  clearFilters: () => void;
  openEditor: (id: string) => void;
  duplicate: (instance: Instance) => void;
}) {
  return <div className="workspace-content">
    <div className="page-heading"><h1>Instances</h1><p>Manage your Minecraft setups. Editing one won’t change your play selection.</p></div>
    <div className="library-controls catalog-controls"><label className="catalog-search"><Icon name="search" className="h-4 w-4" /><input type="search" aria-label="Search instances" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, version, or tag…" /></label><div className="catalog-filters">
      <label><IconLabel icon="folder">Group</IconLabel><select value={libraryGroup} onChange={e => setLibraryGroup(e.target.value)}><option value="All">All groups</option>{[...new Set(instances.map(i => i.group))].sort().filter(group => group !== 'All').map(group => <option key={group}>{group}</option>)}</select></label>
      <label><IconLabel icon="cpu">Loader</IconLabel><select value={libraryLoader} onChange={e => setLibraryLoader(e.target.value)}><option value="All">All loaders</option>{[...new Set(instances.map(i => i.loader))].sort().map(loader => <option key={loader}>{loader}</option>)}</select></label>
      <label><IconLabel icon="sort">Sort by</IconLabel><select value={librarySort} onChange={e => setLibrarySort(e.target.value)}><option value="name">Name A–Z</option><option value="version">Game version</option><option value="memory">Memory allocation</option></select></label>
    </div></div>
    <div className="catalog-heading"><h2>Library</h2><span role="status">{visible.length} of {instances.length}</span>{(search || libraryGroup !== 'All' || libraryLoader !== 'All') && <button className="flint-action catalog-reset" onClick={clearFilters}>Clear filters</button>}</div>
    <div className="library-table"><div className="library-table-head" aria-hidden="true"><span>Instance</span><span className="library-group">Group</span><span className="library-memory">Memory</span><span>Actions</span></div>
      {visible.map(item => <InstanceRow key={item.id} item={item} current={selectedId === item.id} memory={memory} edit={() => openEditor(item.id)} duplicate={() => duplicate(item)} />)}
      {!visible.length && <div className="pack-empty"><Icon name="search" /><h3>No matching instances</h3><p>Try a different name or clear your filters.</p></div>}
    </div>
  </div>;
}
