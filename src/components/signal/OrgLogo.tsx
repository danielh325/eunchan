import AssetImage from "@/components/AssetImage";

export default function OrgLogo({ name, src }: { name: string; src: string }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-heading p-1">
      <AssetImage src={src} alt={name} sizes="40px" className="h-full w-full object-contain" />
    </span>
  );
}
