import { useCallback, useState } from "react";
import { toast } from "sonner";
import { site } from "@/data/content";

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy"); ta.remove();
    return ok;
  }
}

export function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async () => {
    const ok = await copyText(site.email);
    if (ok) { setCopied(true); toast.success(`Copied ${site.email}`); setTimeout(() => setCopied(false), 1800); }
    else window.location.href = `mailto:${site.email}`;
  }, []);
  return { copied, copy };
}
