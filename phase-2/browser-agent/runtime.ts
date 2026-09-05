import type { BrowserAction, BrowserActionResult, BrowserAgentMode, BrowserController } from "./types.ts";
import { allows, requiredPermission, validateNavigation } from "./policy.ts";

export type BrowserAudit = {
  requestId: string;
  action: BrowserAction["type"];
  ok: boolean;
  detail?: string;
  durationMs: number;
};

export class BrowserAgentRuntime {
  constructor(
    private readonly controller: BrowserController,
    private readonly mode: BrowserAgentMode = "safe",
    private readonly audit: (entry: BrowserAudit) => void = () => {},
  ) {}

  async run(requestId: string, action: BrowserAction, signal?: AbortSignal): Promise<BrowserActionResult> {
    const started = Date.now();
    try {
      if (signal?.aborted) throw new DOMException("Operation cancelled.", "AbortError");
      const permission = requiredPermission(action);
      if (!allows(this.mode, permission)) throw new Error(`Browser permission denied: ${permission}`);
      if (action.type === "navigate") validateNavigation(action.url);

      let result: BrowserActionResult;
      switch (action.type) {
        case "snapshot": result = { ok: true, action: action.type, snapshot: await this.controller.snapshot(signal) }; break;
        case "navigate": result = await this.controller.navigate(action.url, signal); break;
        case "back": result = await this.controller.back(signal); break;
        case "forward": result = await this.controller.forward(signal); break;
        case "reload": result = await this.controller.reload(signal); break;
        case "click": result = await this.controller.click(action.elementId, signal); break;
        case "type": result = await this.controller.type(action.elementId, action.text, signal); break;
        case "press": result = await this.controller.press(action.key, signal); break;
        case "scroll": result = await this.controller.scroll(action.x ?? 0, action.y ?? 600, signal); break;
        case "wait": result = await this.controller.wait(Math.min(action.ms, 10_000), signal); break;
      }
      this.audit({ requestId, action: action.type, ok: result.ok, detail: result.detail, durationMs: Date.now() - started });
      return result;
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      this.audit({ requestId, action: action.type, ok: false, detail, durationMs: Date.now() - started });
      throw error;
    }
  }

  async close() { await this.controller.close(); }
}
