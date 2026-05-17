import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export default function CodeBlock({ code, language = "jsx", filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-border overflow-hidden my-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between bg-[hsl(220,15%,15%)] px-4 py-2.5">
        <div className="flex items-center gap-3">
          {/* Traffic lights */}
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[hsl(0,80%,50%)]" />
            <div className="w-3 h-3 rounded-full bg-[hsl(40,90%,55%)]" />
            <div className="w-3 h-3 rounded-full bg-[hsl(120,60%,45%)]" />
          </div>
          {filename && (
            <span className="text-xs text-white/50 font-mono">{filename}</span>
          )}
          {!filename && (
            <span className="text-xs text-white/40 uppercase tracking-wider">{language}</span>
          )}
        </div>
        <button
          data-testid="button-copy-code"
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition-colors px-2 py-1 rounded hover:bg-white/10"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code body */}
      <div className="bg-[hsl(220,15%,12%)] overflow-x-auto">
        <pre className="p-5 text-sm leading-relaxed">
          <code className="font-mono text-[hsl(187,70%,75%)]">
            {highlightCode(code, language)}
          </code>
        </pre>
      </div>
    </div>
  );
}

function highlightCode(code: string, language: string) {
  if (language === "bash") {
    return (
      <>
        {code.split("\n").map((line, i) => (
          <div key={i} className="flex gap-3">
            <span className="text-white/30 select-none w-4 flex-shrink-0 text-right">{i + 1}</span>
            <span className="text-[hsl(120,60%,70%)]">{line}</span>
          </div>
        ))}
      </>
    );
  }

  const lines = code.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <div key={i} className="flex gap-3">
          <span className="text-white/25 select-none w-4 flex-shrink-0 text-right text-xs pt-px">{i + 1}</span>
          <span dangerouslySetInnerHTML={{ __html: colorizeJSX(line) }} />
        </div>
      ))}
    </>
  );
}

function colorizeJSX(line: string): string {
  // Simple syntax highlighting for JSX/JS
  return line
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    // keywords
    .replace(
      /\b(import|export|default|function|return|from|const|let|var|if|else|new|class|extends)\b/g,
      '<span style="color:hsl(300,60%,75%)">$1</span>'
    )
    // strings
    .replace(
      /('([^']*)'|"([^"]*)")/g,
      '<span style="color:hsl(40,90%,70%)">$1</span>'
    )
    // JSX tags (re-add < > after escaping)
    .replace(
      /&lt;(\/?[A-Za-z][A-Za-z0-9.]*)/g,
      '&lt;<span style="color:hsl(0,80%,70%)">$1</span>'
    )
    // comments
    .replace(
      /(\/\/.*$)/,
      '<span style="color:hsl(120,30%,55%)">$1</span>'
    );
}
