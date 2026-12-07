import type { IconName } from '../components/Icon';
import type { Instance, LauncherPage, SettingGroup, UpdateArticle } from '../types';

export const instanceIcons = [
  { id: 'grass', name: 'Grass block', category: 'Blocks', hint: 'Classic survival' },
  { id: 'craft', name: 'Crafting table', category: 'Blocks', hint: 'Build & create' },
  { id: 'diamond', name: 'Diamond', category: 'Treasures', hint: 'Something special' },
  { id: 'stone', name: 'Amethyst', category: 'Treasures', hint: 'A little magic' },
  { id: 'redstone', name: 'Redstone', category: 'Treasures', hint: 'Technical worlds' },
  { id: 'ender', name: 'Ender pearl', category: 'Treasures', hint: 'Far-off adventures' },
  { id: 'pickaxe', name: 'Diamond pickaxe', category: 'Equipment', hint: 'Ready to explore' },
  { id: 'potion', name: 'Potion', category: 'Equipment', hint: 'Try something new' },
];

export const contentCategories = [
  { type: 'mod', label: 'Mods', extension: '.jar', directory: 'mods' },
  { type: 'resource', label: 'Resource packs', extension: '.zip', directory: 'resourcepacks' },
  { type: 'shader', label: 'Shader packs', extension: '.zip', directory: 'shaderpacks' },
  { type: 'world', label: 'Worlds', extension: '.zip', directory: 'saves' },
] as const;

export const defaultInstances: Instance[] = [
  { id: 'vanilla', name: 'Just Minecraft', version: '1.21.4', loader: 'Vanilla', mods: 0, kind: 'grass', last: '2 hours ago', group: 'Vanilla' },
  { id: 'fabric', name: 'A little more Minecraft', version: '1.21.4', loader: 'Fabric', mods: 42, kind: 'diamond', last: 'Yesterday', group: 'Modded' },
  { id: 'create', name: 'Create & chill', version: '1.20.1', loader: 'Forge', mods: 128, kind: 'craft', last: '3 days ago', group: 'Modded' },
  { id: 'old', name: 'The good old days', version: '1.8.9', loader: 'Vanilla', mods: 0, kind: 'stone', last: 'Last week', group: 'Vanilla' },
];

export const updates: UpdateArticle[] = [
  {
    id: 'garden', category: 'Minecraft', label: 'JAVA 1.21.4', date: 'Dec 3, 2024', title: 'A quiet forest. An unexpected visitor.',
    summary: 'Meet the Pale Garden, discover pale oak, and keep an eye on the Creaking.',
    paragraphs: ['The Garden Awakens introduced the Pale Garden biome, pale oak wood, hanging moss, and the Creaking in Java Edition 1.21.4.', 'The Creaking is tied to a Creaking Heart hidden among the trees. Explore carefully after dark—and keep your eyes open.', 'Already have a world you love? Back it up before moving to another Minecraft version. Modded instances also need compatible loader and mod versions.'],
    kind: 'grass', link: 'https://www.minecraft.net/en-us/article/minecraft-java-edition-1-21-4',
  },
  {
    id: 'flint', category: 'Launcher', label: 'FLINT 0.2.0', date: 'Preview release', title: 'Your instances, a little more at home.',
    summary: 'Quick switching, one-click duplication, and memory settings that stay put.',
    paragraphs: ['Flint keeps your instance configurations and memory preferences on this device.', 'Use the instance picker in the launch bar to change your launch target. The library lets you edit and duplicate configurations without changing that target.', 'Modpack archives can be downloaded from Modrinth. Installing packs, downloading Minecraft game files, signing in with Microsoft, and starting the game still require a desktop launcher.'],
    kind: 'craft', link: '',
  },
  {
    id: 'memory', category: 'Guides', label: 'QUICK GUIDE', date: '3 min read', title: 'More RAM isn’t always better.',
    summary: 'Find a comfortable starting point for vanilla and modded Minecraft.',
    paragraphs: ['For vanilla Minecraft, 4 GB is a reasonable starting point. Larger modpacks often benefit from 6–8 GB, but follow the modpack author’s recommendation.', 'Leave memory available for your operating system and other apps. Allocating all of your RAM to Java can make the whole machine slower.', 'Open Settings → Java & memory to adjust memory allocation. Flint saves your selection locally; the preview does not apply it to a running Java process.'],
    kind: 'diamond', link: '',
  },
];

export const preferenceDefaults: Record<string, string | boolean> = {
  startPage: 'Play', closeBehavior: 'Keep open', updates: 'Stable releases',
  snapshots: false, resolution: '1280 × 720', fullscreen: false,
  javaMode: 'Automatic by Minecraft version', javaPath: '', jvm: '',
  downloads: '4', bandwidth: 'Unlimited', verify: true,
  instancesPath: '', backupsPath: '', backup: true, backupCount: '5',
  console: 'On crash', timestamps: true, logLevel: 'Info',
  reducedMotion: false, discord: false, fps: 'Unlimited', launchArgs: '',
};

export const settingGroups: Record<string, SettingGroup> = {
  General: { title: 'Make yourself at home', description: 'A few small things to make Flint feel right for you.', controls: [
    { key: 'startPage', label: 'When Flint opens', help: 'Choose where you’d like to start next time.', options: ['Play', 'Instances', 'Modpacks', 'Activity'] },
    { key: 'closeBehavior', label: 'After the game starts', help: 'For the desktop launcher. This won’t close your browser.', options: ['Keep open', 'Minimize launcher', 'Hide until game closes'] },
    { key: 'updates', label: 'Updates to receive', help: 'Choose stable updates or try beta releases in the desktop launcher.', options: ['Stable releases', 'Beta releases'] },
    { key: 'snapshots', label: 'Show Minecraft snapshots', help: 'Keep this preference for when live Minecraft versions are available.', toggle: true },
    { key: 'reducedMotion', label: 'Use less animation', help: 'Keep things still by turning off interface transitions.', toggle: true },
  ] },
  'Java & memory': { title: 'Give Minecraft room to breathe', description: 'Set your usual Java and memory choices. You can change them for each instance.', controls: [
    { key: 'javaMode', label: 'Which Java to use', help: 'The desktop launcher is needed to find Java on your computer.', options: ['Automatic by Minecraft version', 'Custom executable'] },
    { key: 'javaPath', label: 'Path to Java', help: 'We’ll save the path here, but can’t check files from your browser.', placeholder: '/path/to/java/bin/java' },
    { key: 'jvm', label: 'Extra Java options', help: 'For advanced tuning. Use the memory controls above instead of adding -Xmx.', placeholder: '-XX:+UseG1GC' },
  ] },
  Game: { title: 'Your game, your setup', description: 'Choose how Minecraft should open. These preferences won’t change a running game.', controls: [
    { key: 'resolution', label: 'Window resolution', help: 'The initial size of the game window.', options: ['Auto', '1280 × 720', '1600 × 900', '1920 × 1080', '2560 × 1440'] },
    { key: 'fullscreen', label: 'Start fullscreen', help: 'Uses the game’s fullscreen launch option.', toggle: true },
    { key: 'fps', label: 'Frame rate limit', help: 'Your preferred limit. Applying it needs a connection to the game.', options: ['Unlimited', '60', '120', '144', '165', '240'] },
    { key: 'launchArgs', label: 'Extra launch options', help: 'Advanced game arguments. Keep passwords and account tokens out of here.', placeholder: 'Optional game arguments' },
    { key: 'discord', label: 'Show what I’m playing on Discord', help: 'Off by default. Sharing your activity needs the desktop launcher.', toggle: true },
  ] },
  Downloads: { title: 'Keep downloads comfortable', description: 'Preferences for desktop downloads. Your browser handles modpack downloads separately.', controls: [
    { key: 'downloads', label: 'Downloads at once', help: 'Try a lower number if your connection struggles.', options: ['1', '2', '4', '8'] },
    { key: 'bandwidth', label: 'Download speed limit', help: 'Leave some bandwidth for everything else. Saved for the desktop launcher.', options: ['Unlimited', '1 MB/s', '5 MB/s', '10 MB/s', '25 MB/s'] },
    { key: 'verify', label: 'Check files after downloading', help: 'Ask the desktop launcher to check files against the provider’s file hashes.', toggle: true },
  ] },
  'Files & backups': { title: 'A place for everything', description: 'Plan where your instances and backups will live. This browser can’t create folders or backups.', controls: [
    { key: 'instancesPath', label: 'Where to keep instances', help: 'Leave this blank to use the desktop launcher’s usual folder.', placeholder: 'Use the default instance folder' },
    { key: 'backupsPath', label: 'Where to keep backups', help: 'A separate drive is a good choice for important worlds.', placeholder: 'Use the default backup folder' },
    { key: 'backup', label: 'Back up before changing versions', help: 'Save this preference for desktop backups. No backups run here.', toggle: true },
    { key: 'backupCount', label: 'Backups to keep', help: 'How many copies the desktop launcher should keep for each instance.', options: ['3', '5', '10', '20'] },
  ] },
  Diagnostics: { title: 'When you need a closer look', description: 'Choose how to see game logs, or take your settings with you.', controls: [
    { key: 'console', label: 'When to show the console', help: 'Game logs will be available when a desktop game is connected.', options: ['On crash', 'Always', 'Never'] },
    { key: 'timestamps', label: 'Show the time beside log messages', help: 'Makes it easier to follow what happened and when.', toggle: true },
    { key: 'logLevel', label: 'How much detail to log', help: 'Debug logs can include information about your computer.', options: ['Info', 'Warning', 'Debug'] },
  ] },
};

export const settingsIcons: Record<string, IconName> = {
  General: 'sliders', 'Java & memory': 'cpu', Game: 'monitor', Downloads: 'download',
  'Files & backups': 'shield', Diagnostics: 'terminal', Accounts: 'user',
};

export const launcherPages: LauncherPage[] = [
  { id: 'Play', title: 'Home', icon: 'home' },
  { id: 'Instances', title: 'Instances', icon: 'grid' },
  { id: 'Modpacks', title: 'Modpacks', icon: 'box' },
  { id: 'Activity', title: 'Activity', icon: 'clock' },
  { id: 'Settings', title: 'Settings', icon: 'settings' },
];
