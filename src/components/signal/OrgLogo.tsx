type OrgLogoProps = {
  name: string;
  src?: string;
};

function monogram(name: string) {
  const capitals = name.match(/[A-Z]/g)?.join("");
  if (capitals && capitals.length >= 2) return capitals.slice(0, 2);
  return name.split(/\s+/).map((word) => word[0]).join("").slice(0, 2).toUpperCase();
}

export default function OrgLogo({ name, src }: OrgLogoProps) {
  const tile = "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border p-1 md:h-10 md:w-10";

  if (!src) {
    return (
      <span role="img" aria-label={name} className={`${tile} bg-secondary font-mono text-[10px] font-semibold text-supporting md:text-xs`}>
        <span aria-hidden="true">{monogram(name)}</span>
      </span>
    );
  }

  return (
    <span className={`${tile} bg-primary-foreground`}>
      <img src={src} alt={name} className="h-full w-full object-contain" />
    </span>
  );
}
