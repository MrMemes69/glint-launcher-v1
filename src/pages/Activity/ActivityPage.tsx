import { Icon } from '../../components/Icon';
import type { Activity } from '../../types';

export function ActivityPage({ logs, browseModpacks }: { logs: Activity[]; browseModpacks: () => void }) {
  return <div className="workspace-content">
    <div className="page-heading"><h1>Activity</h1><p>Downloads and changes from this session.</p></div>
    {logs.length ? <div className="activity-list" aria-label="Session activity">{logs.map(log => <div key={log.id} className="activity-row"><span className="notice-icon notice-icon-guide"><Icon name={log.icon} className="h-4 w-4" /></span><div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold">{log.name}</p><p className="mt-1 break-words text-sm text-[#b9bdb1]">{log.detail}</p></div><span className="shrink-0 text-xs text-[#b9bdb1]">{log.time}</span></div>)}</div> : <div className="pack-empty"><Icon name="clock" /><h2>No activity yet</h2><p>When you download a modpack or save an instance, it will appear here.</p><button className="flint-action" onClick={browseModpacks}>Browse modpacks <Icon name="chevron" className="h-4 w-4" /></button></div>}
  </div>;
}
