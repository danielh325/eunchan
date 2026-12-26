import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import { holdStage } from "@/components/stage/stageStore";
import { isSection, loadPage } from "@/pages/sections";
import { useLite } from "./lite";

const TITLE = "page-title";
const LONGEST_WAIT_MS = 300; // the browser holds the old picture still while it waits, so keep it short

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

/** The new page's code may still be starting, so give its title a moment to be there. */
async function titleShown() {
  for (let waited = 0; waited < LONGEST_WAIT_MS && !document.querySelector(`h1.${TITLE}`); waited += 16) await wait(16);
}

/**
 * Follow a link as one continuous movement: a name marked data-flow inside it grows into the next page's title.
 * Browsers without view transitions, and people who asked for less motion, follow the link as usual.
 */
export function useFlow() {
  const navigate = useNavigate();
  const { motionEnabled } = useLite();
  return async (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    const id = path.slice(1), current = event.currentTarget.getAttribute("aria-current") === "page";
    if (!isSection(id) || current || !motionEnabled || !document.startViewTransition || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const name = event.currentTarget.querySelector<HTMLElement>("[data-flow]");
    await Promise.race([loadPage(id).catch(() => undefined), wait(LONGEST_WAIT_MS)]); // on a slow line, go anyway and let the page show it is loading
    if (name) {
      document.querySelectorAll<HTMLElement>(`h1.${TITLE}`).forEach((title) => { title.style.viewTransitionName = "none"; });
      name.style.viewTransitionName = TITLE;
    }
    document.documentElement.dataset.flowing = "";
    const release = holdStage();
    const flow = document.startViewTransition(async () => { flushSync(() => navigate(path)); await titleShown(); });
    flow.finished.finally(() => { delete document.documentElement.dataset.flowing; release(); });
  };
}
