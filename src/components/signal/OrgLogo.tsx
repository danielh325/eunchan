import type { LucideIcon } from "lucide-react";
import AssetImage from "@/components/AssetImage";

type OrgLogoProps = {
  name: string;
  src?: string;
  icon?: LucideIcon;
};

function monogram(name: string) {
  const capitals = name.match(/[A-Z]/g)?.join("");
  if (capitals && capitals.length >= 2) return capitals.slice(0, 2);
  return name.split(/\s+/).map((word) => word[0]).join("").slice(0, 2).toUpperCase();
}

export default function OrgLogo({ name, src, icon: Icon }: OrgLogoProps) {
  const tile = "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border p-1 md:h-10 md:w-10";

  if (!src && Icon) {
    return (
      <span role="img" aria-label={name} className={`${tile} bg-primary-foreground text-[#012169]`}>
        <Icon aria-hidden="true" className="h-full w-full" strokeWidth={1.75} />
      </span>
    );
  }

  if (!src) {
    return (
      <span role="img" aria-label={name} className={`${tile} bg-elevated font-mono text-[10px] font-semibold text-supporting md:text-xs`}>
        <span aria-hidden="true">{monogram(name)}</span>
      </span>
    );
  }

  return (
    <span className={`${tile} bg-primary-foreground`}>
      <AssetImage src={src} alt={name} sizes="40px" className="h-full w-full object-contain" />
    </span>
  );
}
