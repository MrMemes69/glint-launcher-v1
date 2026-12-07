import { useState } from 'react';
import { BlockIcon } from '../../components/BlockIcon';
import { Icon, IconLabel } from '../../components/Icon';
import { MemoryDial } from '../../components/MemoryDial';
import { ToggleSwitch } from '../../components/ToggleSwitch';
import { settingGroups, settingsIcons } from '../../data/launcher';
import { button, field, settingsCard } from '../../styles';

export function SettingsPanel({ preferences, update, memory, setMemory, checks, setChecks, account, exportConfig, reset }: {
  preferences: Record<string, string | boolean>; update: (key: string, value: string | boolean) => void;
  memory: number; setMemory: (n: number) => void; checks: boolean; setChecks: (b: boolean) => void;
  account: () => void; exportConfig: () => void; reset: () => void;
}) {
  const [tab, setTab] = useState('General');
  const [confirmReset, setConfirmReset] = useState(false);
  const group = settingGroups[tab];
  return <div className="settings-layout">
    <nav aria-label="Settings categories" className="settings-category-list">{[...Object.keys(settingGroups), 'Accounts'].map(label => <button key={label} onClick={() => { setTab(label); setConfirmReset(false); }} aria-pressed={tab === label}><IconLabel icon={settingsIcons[label]}>{label}</IconLabel></button>)}</nav>
    <div className="min-w-0 max-w-3xl">
      <section className="space-y-4">
        <div><h2 className="text-lg font-semibold">{group?.title || 'Your profile, your privacy'}</h2><p className="mt-1 text-sm leading-6 text-[#b5bbad]">{group?.description || 'This profile stays on your device. Microsoft sign-in isn’t available here yet.'}</p></div>
        <div className="space-y-3">
          {tab === 'Java & memory' && <div className={`${settingsCard} space-y-4`}><div><h3 className="text-base font-semibold"><IconLabel icon="memory">Maximum game memory</IconLabel></h3><p className="mt-2 text-sm leading-6 text-stone-300">The most RAM Java may use. Leave memory for your operating system; hardware capacity isn’t detected in this preview.</p></div><MemoryDial id="global-memory" value={Math.round(memory * 1024)} change={mib => setMemory(mib / 1024)} /></div>}
          {tab === 'General' && <div className={`${settingsCard} flex items-center justify-between gap-4`}><div><h3 className="text-sm font-medium"><IconLabel icon="shield">Pre-launch checks</IconLabel></h3><p className="mt-1 text-sm text-stone-300">Show configuration checks in the launch preview.</p></div><ToggleSwitch label="Pre-launch checks" value={checks} change={setChecks} /></div>}
          {group?.controls.map(control => <div key={control.key} className={`${settingsCard} gap-5 ${control.options || control.toggle ? 'flex flex-wrap items-center justify-between' : ''}`}><div className="min-w-0 flex-1"><label htmlFor={`pref-${control.key}`} className="text-sm font-medium">{control.label}</label><p className="mt-2 text-sm leading-6 text-stone-300">{control.help}</p></div>
            {control.toggle ? <ToggleSwitch id={`pref-${control.key}`} label={control.label} value={Boolean(preferences[control.key])} change={value => update(control.key, value)} /> : control.options ? <select id={`pref-${control.key}`} value={String(preferences[control.key])} onChange={e => update(control.key, e.target.value)} className={`${field} mt-0 w-full sm:w-auto sm:max-w-[250px]`}>{control.options.map(option => <option key={option} value={option}>{control.key === 'startPage' && option === 'Play' ? 'Home' : option}</option>)}</select> : <input id={`pref-${control.key}`} value={String(preferences[control.key])} onChange={e => update(control.key, e.target.value)} placeholder={control.placeholder} spellCheck={false} maxLength={1000} className={field} />}
          </div>)}
          {tab === 'Accounts' && <div className={`${settingsCard} space-y-5`}><div className="flex items-center gap-4 rounded-lg bg-black/15 p-4"><BlockIcon kind="grass" /><div className="flex-1"><p className="text-sm font-semibold">Steve</p><p className="mt-1 text-sm text-stone-300">Local profile · not authenticated</p></div><button onClick={account} className={`${button} bg-white/5 hover:bg-white/10`}>Details</button></div><p className="text-sm leading-6 text-stone-300">Microsoft sign-in, account switching, skins, and entitlement verification require desktop authentication. No passwords or account tokens are collected in this preview.</p><p className="text-sm leading-6 text-stone-300">No analytics are sent by Flint. Discord presence is off by default. This preview loads its font from Google Fonts.</p></div>}
        </div>
      </section>
      {tab === 'Diagnostics' && <section className="mt-5 rounded-xl border border-white/10 bg-[#2d302a] p-5"><h3 className="text-sm font-semibold">Configuration tools</h3><p className="mt-2 text-sm text-stone-300">Export your local instances and preferences. Reset only changes launcher preferences, not your instance library.</p><div className="mt-4 flex flex-wrap gap-2"><button onClick={exportConfig} className={`${button} bg-[#414a35] text-[#e2edce]`}><Icon name="download" className="h-4 w-4" />Export JSON</button><button onClick={() => { if (confirmReset) { reset(); setConfirmReset(false); } else setConfirmReset(true); }} className={`${button} border border-white/15 text-[#efcfa0]`}>{confirmReset ? 'Confirm reset preferences' : 'Reset preferences'}</button>{confirmReset && <button onClick={() => setConfirmReset(false)} className={`${button} text-stone-300`}>Cancel</button>}</div></section>}
    </div>
  </div>;
}
