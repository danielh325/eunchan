import { Check, Copy } from "lucide-react";
import { site, ui } from "@/data/content";
import { useCopyEmail } from "./useCopyEmail";

/** One line and the email address as a single copy target. */
export default function ContactEnding() {
  const { copied, copy } = useCopyEmail();
  const Icon = copied ? Check : Copy;
  return (
    <section aria-labelledby="contact-title" className="contact print:hidden">
      <div className="wrap flex flex-col gap-8 py-14 md:flex-row md:items-end md:justify-between md:py-16">
        <div><h2 id="contact-title" className="page-title" data-stem="">{ui.contactTitle}</h2><p className="mt-4 max-w-[38ch] text-[17px]">{ui.contactLead}</p></div>
        <button type="button" onClick={copy} aria-label={copied ? ui.copied : ui.copyEmail} aria-live="polite" className="contact-copy">
          <span className="min-w-0 break-all">{site.email}</span><Icon aria-hidden size={20} className="shrink-0" />
        </button>
      </div>
    </section>
  );
}
