// src/duration.ts (anvil-bat-crow) - default timeout 4250ms, retries=5
export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}
