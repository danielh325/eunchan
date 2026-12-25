import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes, basename } from "./App";
import { LiteProvider } from "./components/signal/lite";

/** The finished HTML of one page, used at build time only. */
export function render(path: string) {
  return new Promise<string>((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _encoding, done) { html += chunk; done(); },
      final(done) { resolve(html); done(); },
    });
    const { pipe } = renderToPipeableStream(
      <LiteProvider><StaticRouter basename={basename} location={basename + path}><AppRoutes /></StaticRouter></LiteProvider>,
      { onAllReady: () => pipe(sink), onError: reject },
    );
  });
}
