import type { BrowserAction, BrowserAgentMode, BrowserPermission } from "./types.ts";

const SENSITIVE_HOSTS = new Set(["accounts.google.com", "login.microsoftonline.com", "paypal.com"]);

export function requiredPermission(action: BrowserAction): BrowserPermission {
  switch (action.type) {
    case "snapshot": return "inspect";
    case "navigate": return "navigate";
    case "back":
    case "forward":
    case "reload":
    case "scroll":
    case "wait": return "interact";
    case "click":
    case "type":
    case "press": return "interact";
  }
}

export function allows(mode: BrowserAgentMode, permission: BrowserPermission): boolean {
  if (mode === "safe") return permission === "inspect" || permission === "navigate";
  if (mode === "assisted") return permission !== "sensitive" && permission !== "upload";
  return true;
}

export function validateNavigation(rawUrl: string): URL {
  const url = new URL(rawUrl);
  if (!/^https?:$/.test(url.protocol)) throw new Error("Only HTTP(S) navigation is allowed.");
  if (url.username || url.password) throw new Error("Credential-bearing URLs are not allowed.");
  if (SENSITIVE_HOSTS.has(url.hostname)) throw new Error("Sensitive authentication host requires explicit approval.");
  return url;
}
