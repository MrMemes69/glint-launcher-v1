import { useState } from 'react';
import { Icon } from '../../components/Icon';
import type { Modpack } from './modrinth';

export function PackImage({ pack }: { pack: Modpack }) {
  const [failed, setFailed] = useState(false);
  return <span className="pack-image" aria-hidden="true">{pack.icon_url?.startsWith('https://cdn.modrinth.com/') && !failed ? <img src={pack.icon_url} alt="" loading="lazy" onError={() => setFailed(true)} /> : <Icon name="box" className="h-6 w-6" />}</span>;
}
