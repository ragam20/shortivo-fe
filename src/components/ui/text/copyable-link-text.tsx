import { cn } from "@/lib/utils";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function CopyAbleLinkText({
  text,
  className,
  fontStyle,
}: {
  text: string;
  className?: string;
  fontStyle?: string;
}) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Couldn’t copy. Select the short link and copy it manually.");
    }
  }
  return (
    <div className={cn("flex items-center gap-1 text-primary", className)}>
      <a
        href={text}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("min-w-0 text-sm font-medium hover:underline", fontStyle)}
      >
        {text}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy short link"
        title="Copy short link"
        className="shrink-0 rounded-lg p-2 hover:bg-accent"
      >
        {copied ? (
          <Check className="size-4 text-emerald-700" />
        ) : (
          <Copy className="size-4" />
        )}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}
