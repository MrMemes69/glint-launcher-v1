import { Icon } from '../../components/Icon';
import { SettingsPanel } from '../../features/settings/SettingsPanel';

export function SettingsPage({ preferences, updatePreference, memory, setMemory, checks, setChecks, openAccount, exportConfig, resetPreferences }: {
  preferences: Record<string, string | boolean>;
  updatePreference: (key: string, value: string | boolean) => void;
  memory: number;
  setMemory: (value: number) => void;
  checks: boolean;
  setChecks: (value: boolean) => void;
  openAccount: () => void;
  exportConfig: () => void;
  resetPreferences: () => void;
}) {
  return <div className="workspace-content">
    <div className="page-heading"><p className="flint-eyebrow"><Icon name="sliders" className="h-4 w-4" /> Preferences</p><h1>Launcher settings</h1><p>Change defaults for this device. Settings save automatically.</p></div>
    <SettingsPanel preferences={preferences} update={updatePreference} memory={memory} setMemory={setMemory} checks={checks} setChecks={setChecks} account={openAccount} exportConfig={exportConfig} reset={resetPreferences} />
  </div>;
}
