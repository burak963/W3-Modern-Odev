import { useState } from "react";
import { Play, Copy, Check } from "lucide-react";

interface TryItBoxProps {
  title: string;
  description?: string;
  code: string;
}

export default function TryItBox({ title, description, code }: TryItBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border-2 border-[hsl(187,100%,38%)] overflow-hidden my-8 shadow-sm">
      {/* Header */}
      <div className="bg-[hsl(187,60%,92%)] px-5 py-3 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[hsl(187,100%,30%)] mb-0.5">
            {title}
          </p>
          {description && (
            <p className="text-sm text-[hsl(187,50%,35%)]">{description}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            data-testid="button-copy-try-it"
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs font-medium text-[hsl(187,100%,30%)] hover:text-[hsl(187,100%,25%)] transition-colors px-2 py-1 rounded hover:bg-[hsl(187,60%,85%)]"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      {/* Code */}
      <div className="bg-[hsl(220,15%,12%)] overflow-x-auto">
        <pre className="p-5 text-sm leading-relaxed">
          <code className="font-mono">
            {code.split("\n").map((line, i) => (
              <div key={i} className="flex gap-3">
                <span className="text-white/25 select-none w-4 flex-shrink-0 text-right text-xs pt-px">{i + 1}</span>
                <span
                  style={{ color: "hsl(187,70%,75%)" }}
                  dangerouslySetInnerHTML={{ __html: simpleHighlight(line) }}
                />
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-[hsl(187,60%,80%)] px-5 py-3 flex items-center gap-3">
        <button
          data-testid="button-try-it"
          className="flex items-center gap-2 px-4 py-2 bg-[hsl(0,80%,50%)] hover:bg-[hsl(0,80%,44%)] text-white text-sm font-semibold rounded-lg transition-colors"
        >
          <Play className="w-3.5 h-3.5 fill-white" />
          Try it Yourself
        </button>
        <span className="text-xs text-muted-foreground">
          Open in code editor to run this example
        </span>
      </div>
    </div>
  );
}

function simpleHighlight(line: string): string {
  return line
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(
      /\b(import|export|default|function|return|from|const|let|var)\b/g,
      '<span style="color:hsl(300,60%,75%)">$1</span>'
    )
    .replace(
      /('([^']*)'|"([^"]*)")/g,
      '<span style="color:hsl(40,90%,70%)">$1</span>'
    )
    .replace(
      /&lt;(\/?[A-Za-z][A-Za-z0-9.]*)/g,
      '&lt;<span style="color:hsl(0,80%,70%)">$1</span>'
    );
}
