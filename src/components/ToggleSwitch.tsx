export function ToggleSwitch({ label, value, change, id }: { label: string; value: boolean; change: (value: boolean) => void; id?: string }) {
  return <button id={id} type="button" role="switch" aria-checked={value} aria-label={label} onClick={() => change(!value)} className="group flex min-h-11 w-11 shrink-0 items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#e6bc81]">
    <span aria-hidden="true" className={`relative h-5 w-9 rounded-full border transition-colors duration-150 motion-reduce:transition-none ${value ? 'border-[#a5b890] bg-[#95aa7e] group-hover:bg-[#a6ba91]' : 'border-[#747c6a] bg-[#363e30] group-hover:border-[#a0a891]'}`}>
      <span className={`absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full shadow-sm transition-[transform,background-color] duration-150 motion-reduce:transition-none ${value ? 'translate-x-4 bg-[#20281b]' : 'translate-x-0 bg-[#c5cbbd]'}`} />
    </span>
  </button>;
}
