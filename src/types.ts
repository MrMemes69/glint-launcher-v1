import type { IconName } from './components/Icon';

export type ContentEntry = {
  id: string;
  name: string;
  type: 'mod' | 'resource' | 'shader' | 'world';
  size: number;
  enabled: boolean;
};

export type Instance = {
  id: string;
  name: string;
  version: string;
  loader: string;
  mods: number;
  kind: string;
  last: string;
  group: string;
  notes?: string;
  tags?: string;
  loaderVersion?: string;
  memory?: number;
  javaPath?: string;
  jvm?: string;
  resolution?: string;
  fullscreen?: boolean;
  server?: string;
  backup?: boolean;
  console?: string;
  contents?: ContentEntry[];
  advanced?: Record<string, string | boolean>;
};

export type PreferenceControl = {
  key: string;
  label: string;
  help: string;
  options?: string[];
  placeholder?: string;
  toggle?: boolean;
};

export type SettingGroup = {
  title: string;
  description: string;
  controls: PreferenceControl[];
};

export type Activity = {
  id: string;
  name: string;
  detail: string;
  time: string;
  icon: 'download' | 'plus' | 'edit' | 'copy';
};

export type LauncherPage = {
  id: string;
  title: string;
  icon: IconName;
};

export type UpdateArticle = {
  id: string;
  category: 'Minecraft' | 'Launcher' | 'Guides';
  label: string;
  date: string;
  title: string;
  summary: string;
  paragraphs: string[];
  kind: string;
  link: string;
};
