type Option<T extends string> = { id: T; label: string; count?: number };
type Props<T extends string> = { label: string; options: Option<T>[]; value: T; onChange: (id: T) => void; className?: string };

export default function Segmented<T extends string>({ label, options, value, onChange, className = "" }: Props<T>) {
  return (
    <div role="group" aria-label={label} className={`seg ${className}`}>
      {options.map((option) => (
        <button key={option.id} type="button" aria-pressed={value === option.id} onClick={() => onChange(option.id)}>
          {option.label}{option.count !== undefined && <> <span className="seg-count">{option.count}</span></>}
        </button>
      ))}
    </div>
  );
}
