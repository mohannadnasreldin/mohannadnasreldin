import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

/**
 * Visual QA pass: serves dist/ (see scripts/preview.mjs) and captures the
 * key views at desktop, laptop, tablet-free mobile and 320px widths, in both
 * themes and both locales.
 *
 * Usage:
 *   node scripts/preview.mjs dist 4173 &
 *   node scripts/screenshots.mjs
 */
const CHROME =
  process.env.CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = resolve(process.env.SHOT_OUT ?? "docs/screenshots");
const PORT = Number(process.env.CHROME_DEBUG_PORT ?? 9333);
const BASE = process.env.SHOT_BASE ?? "http://127.0.0.1:4173";

const SHOTS = [
  { name: "01-hero-light", url: "/?theme=light", width: 1440, height: 1000 },
  { name: "02-hero-dark", url: "/?theme=dark", width: 1440, height: 1000 },
  { name: "03-proof-light", url: "/?theme=light", width: 1440, height: 1050, scrollTo: "main > section:nth-child(2)", offset: 50 },
  { name: "04-projects-dark", url: "/?theme=dark", width: 1440, height: 1050, scrollTo: "#projects", offset: 40 },
  { name: "05-experience-light", url: "/?theme=light", width: 1440, height: 1050, scrollTo: "#experience", offset: 40 },
  { name: "06-contact-light", url: "/?theme=light", width: 1440, height: 1050, scrollTo: "#contact", offset: 40 },
  { name: "07-mobile-light", url: "/?theme=light", width: 390, height: 844, mobile: true },
  { name: "08-arabic-light", url: "/?lang=ar&theme=light", width: 1440, height: 1000 },
  { name: "09-palette-en", url: "/?theme=dark&lang=en", width: 1440, height: 1000, palette: true },
  { name: "10-header", url: "/?theme=light", width: 1440, height: 110, scale: 2 },
  { name: "11-footer", url: "/?theme=light", width: 1440, height: 900, bottom: true },
  { name: "12-mobile-proof", url: "/?theme=dark", width: 390, height: 844, mobile: true, scrollTo: "main > section:nth-child(2)", offset: 40 },
  { name: "13-narrow", url: "/?theme=light", width: 320, height: 720, mobile: true },
  { name: "14-laptop", url: "/?theme=dark", width: 1280, height: 800 },
  { name: "15-skip-link", url: "/?theme=light", width: 1440, height: 400, focusSkip: true },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 0;
    this.pending = new Map();
    this.sessionId = undefined;
    ws.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      const entry = this.pending.get(message.id);
      if (!entry) return;
      this.pending.delete(message.id);
      if (message.error) entry.reject(new Error(JSON.stringify(message.error)));
      else entry.resolve(message.result);
    });
  }

  send(method, params = {}) {
    const id = (this.nextId += 1);
    const payload = { id, method, params };
    if (this.sessionId) payload.sessionId = this.sessionId;
    this.ws.send(JSON.stringify(payload));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
    });
  }
}

const startChrome = async () => {
  const child = spawn(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${join(tmpdir(), "portfolio-shot-profile")}`,
      "--window-size=1440,1000",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      const info = await response.json();
      return { child, wsUrl: info.webSocketDebuggerUrl };
    } catch {
      await sleep(250);
    }
  }
  throw new Error("Chrome debug endpoint did not start");
};

const main = async () => {
  await mkdir(OUT, { recursive: true });
  const { child, wsUrl } = await startChrome();

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });

  const cdp = new Cdp(ws);
  const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp.send("Target.attachToTarget", {
    targetId,
    flatten: true,
  });
  cdp.sessionId = sessionId;
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Network.enable").catch(() => {});

  for (const shot of SHOTS) {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: shot.width,
      height: shot.height,
      deviceScaleFactor: shot.scale ?? 1,
      mobile: Boolean(shot.mobile),
    });
    await cdp.send("Emulation.setTouchEmulationEnabled", {
      enabled: Boolean(shot.mobile),
    });

    await cdp.send("Page.navigate", { url: `${BASE}${shot.url}` });
    await sleep(4800);

    if (shot.bottom) {
      await cdp.send("Runtime.evaluate", {
        expression:
          "window.scrollTo(0, document.body.scrollHeight); document.documentElement.scrollTop = document.body.scrollHeight",
      });
      await sleep(1400);
      await cdp.send("Runtime.evaluate", {
        expression:
          "document.querySelectorAll('.reveal').forEach(function(n){n.classList.add('is-in','reveal-settled')})",
      });
      await sleep(400);
    }

    if (shot.scrollTo) {
      await cdp.send("Runtime.evaluate", {
        expression: `(function(){var el=document.querySelector(${JSON.stringify(
          shot.scrollTo
        )});if(!el)return 0;var y=el.getBoundingClientRect().top+window.scrollY-(${
          shot.offset ?? 0
        });window.scrollTo(0,y);document.documentElement.scrollTop=y;return Math.round(y);})()`,
        returnByValue: true,
      });
      await sleep(1600);
      await cdp.send("Runtime.evaluate", {
        expression:
          "document.querySelectorAll('.reveal').forEach(function(n){n.classList.add('is-in','reveal-settled')})",
      });
      await sleep(500);
    }

    if (shot.palette) {
      await cdp.send("Runtime.evaluate", {
        expression:
          "window.dispatchEvent(new KeyboardEvent('keydown',{key:'k',ctrlKey:true,bubbles:true}))",
      });
      await sleep(700);
    }

    if (shot.focusSkip) {
      await cdp.send("Runtime.evaluate", {
        expression: "document.querySelector('a[href=\"#main\"]').focus()",
      });
      await sleep(300);
    }

    const { data } = await cdp.send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
    });
    await writeFile(join(OUT, `${shot.name}.png`), Buffer.from(data, "base64"));
    console.log(`captured ${shot.name}`);
  }

  ws.close();
  child.kill();
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
