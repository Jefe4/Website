// Types for lib/chat-engine.js (copied unchanged from the design handoff, v2/chat-engine.js, v3).
export interface ChatLink { label: string; href: string }
export type ChatCtx = { project?: string; mode?: string; fact?: string };
export interface ChatAnswer { kind: string; id?: string; text: string; links: ChatLink[]; follow: string[]; ctx: ChatCtx }
export interface ChatMenu { group: string; prompts: string[] }
export interface ChatFact { id: string; keys: string[]; answer: string; links: ChatLink[]; follow?: string[] }
export interface ChatData {
  version: number; updated: string; note: string; email: string;
  menu: ChatMenu[]; facts: ChatFact[]; fallback: string; starters: string[]; projects: unknown[];
}
declare const api: { ask(data: ChatData, input: string, ctx?: ChatCtx): ChatAnswer; norm(s: string): string };
export default api;
