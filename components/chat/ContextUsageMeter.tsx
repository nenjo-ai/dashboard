"use client";

import { cn } from "@/lib/cn";
import type { ChatContextUsage } from "@/lib/types";

/**
 * Slim bar shown above the message list during an active run: how much of
 * the model context window the prompt currently occupies.
 *
 * `source` distinguishes the pre-call local estimate from the provider's
 * server-reported prompt size.
 */
export function ContextUsageMeter({
  usage,
  className,
}: {
  usage: ChatContextUsage;
  className?: string;
}) {
  const pct = usage.percentUsed;
  const tone =
    pct >= 95 ? "error" : pct >= 85 ? "warning" : "muted";
  const fill =
    tone === "error"
      ? "bg-red-500"
      : tone === "warning"
        ? "bg-amber-500"
        : "bg-deep-space-blue-500 dark:bg-deep-space-blue-400";
  const textTone =
    tone === "error"
      ? "text-red-600 dark:text-red-400"
      : tone === "warning"
        ? "text-amber-600 dark:text-amber-400"
        : "text-gray-500 dark:text-gray-400";
  const annotated =
    usage.source === "reported" ? "server-reported" : "estimated";

  return (
    <div
      className={cn("mb-1 flex w-full flex-col gap-1 px-1", className)}
      role="status"
      aria-live="polite"
      title={`${usage.usedTokens.toLocaleString()} / ${usage.windowTokens.toLocaleString()} tokens (${annotated})`}
    >
      <div className="flex items-center justify-between text-[10px] leading-none">
        <span className="uppercase tracking-wider text-gray-400 dark:text-gray-500">
          Context window
        </span>
        <span className={cn("tabular-nums", textTone)}>{pct}% full</span>
      </div>
      <div className="h-0.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
        <div
          className={cn("h-full transition-all", fill)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
