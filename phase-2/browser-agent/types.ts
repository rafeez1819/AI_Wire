export type BrowserPermission =
  | "inspect"
  | "navigate"
  | "interact"
  | "download"
  | "upload"
  | "sensitive";

export type BrowserAgentMode = "safe" | "assisted" | "full";

export type ElementRef = {
  id: string;
  role: string;
  name?: string;
  tag?: string;
  disabled?: boolean;
};

export type PageSnapshot = {
  url: string;
  title: string;
  text?: string;
  elements: ElementRef[];
  capturedAt: number;
};

export type BrowserAction =
  | { type: "snapshot" }
  | { type: "navigate"; url: string }
  | { type: "back" }
  | { type: "forward" }
  | { type: "reload" }
  | { type: "click"; elementId: string }
  | { type: "type"; elementId: string; text: string }
  | { type: "press"; key: string }
  | { type: "scroll"; x?: number; y?: number }
  | { type: "wait"; ms: number };

export type BrowserActionResult = {
  ok: boolean;
  action: BrowserAction["type"];
  snapshot?: PageSnapshot;
  detail?: string;
};

export interface BrowserController {
  snapshot(signal?: AbortSignal): Promise<PageSnapshot>;
  navigate(url: string, signal?: AbortSignal): Promise<BrowserActionResult>;
  back(signal?: AbortSignal): Promise<BrowserActionResult>;
  forward(signal?: AbortSignal): Promise<BrowserActionResult>;
  reload(signal?: AbortSignal): Promise<BrowserActionResult>;
  click(elementId: string, signal?: AbortSignal): Promise<BrowserActionResult>;
  type(elementId: string, text: string, signal?: AbortSignal): Promise<BrowserActionResult>;
  press(key: string, signal?: AbortSignal): Promise<BrowserActionResult>;
  scroll(x: number, y: number, signal?: AbortSignal): Promise<BrowserActionResult>;
  wait(ms: number, signal?: AbortSignal): Promise<BrowserActionResult>;
  close(): Promise<void>;
}
