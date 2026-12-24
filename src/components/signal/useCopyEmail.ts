import { useCallback, useState } from "react";
import { site, ui } from "@/data/content";

/** The toast library loads with the overlays, not with the page. */
export const notify = (message: string) => { void import("sonner").then(({ toast }) => toast.success(message)); };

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
    if (ok) { setCopied(true); notify(ui.emailCopied); setTimeout(() => setCopied(false), 1800); }
    else window.location.href = `mailto:${site.email}`;
  }, []);
  return { copied, copy };
}
