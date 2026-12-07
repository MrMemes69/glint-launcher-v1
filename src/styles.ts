export const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6bc81] disabled:cursor-not-allowed disabled:opacity-60';
export const field = 'mt-2 min-h-11 w-full rounded-lg border border-white/15 bg-[#202222] px-3 text-sm text-stone-100 outline-none focus:ring-2 focus:ring-[#e6bc81]';
export const settingsCard = 'rounded-xl border border-white/10 bg-[#272c24] p-4';

export const memoryLabel = (gb: number) => `${gb.toLocaleString(undefined, { maximumFractionDigits: 2 })} GB`;
