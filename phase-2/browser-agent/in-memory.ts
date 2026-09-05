import type { BrowserController, BrowserActionResult, ElementRef, PageSnapshot } from "./types.ts";

/** Deterministic controller used by tests and protocol development. */
export class InMemoryBrowserController implements BrowserController {
  private url = "https://example.test/";
  private title = "Example";
  private elements: ElementRef[] = [
    { id: "link-1", role: "link", name: "Example" },
    { id: "input-1", role: "textbox", name: "Search" },
  ];

  async snapshot(): Promise<PageSnapshot> { return { url: this.url, title: this.title, elements: this.elements, capturedAt: Date.now() }; }
  async navigate(url: string): Promise<BrowserActionResult> { this.url = url; return { ok: true, action: "navigate", snapshot: await this.snapshot() }; }
  async back(): Promise<BrowserActionResult> { return { ok: true, action: "back", snapshot: await this.snapshot() }; }
  async forward(): Promise<BrowserActionResult> { return { ok: true, action: "forward", snapshot: await this.snapshot() }; }
  async reload(): Promise<BrowserActionResult> { return { ok: true, action: "reload", snapshot: await this.snapshot() }; }
  async click(elementId: string): Promise<BrowserActionResult> { return { ok: this.elements.some((e) => e.id === elementId), action: "click" }; }
  async type(elementId: string): Promise<BrowserActionResult> { return { ok: this.elements.some((e) => e.id === elementId), action: "type" }; }
  async press(): Promise<BrowserActionResult> { return { ok: true, action: "press" }; }
  async scroll(): Promise<BrowserActionResult> { return { ok: true, action: "scroll" }; }
  async wait(ms: number, signal?: AbortSignal): Promise<BrowserActionResult> {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(resolve, ms);
      signal?.addEventListener("abort", () => { clearTimeout(timer); reject(new DOMException("Operation cancelled.", "AbortError")); }, { once: true });
    });
    return { ok: true, action: "wait" };
  }
  async close() {}
}
