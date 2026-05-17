import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import CodeBlock from "@/components/CodeBlock";
import TryItBox from "@/components/TryItBox";

export default function ReactUpgradePage() {
  const [, navigate] = useLocation();

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 py-10 lg:px-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <a href="/" className="hover:text-[hsl(187,100%,35%)] transition-colors">Tutorials</a>
          <ChevronRight className="w-4 h-4" />
          <a href="/" className="hover:text-[hsl(187,100%,35%)] transition-colors">React</a>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[hsl(187,100%,35%)] font-medium">Upgrade</span>
        </nav>

        {/* Page header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[hsl(187,100%,35%)] bg-[hsl(187,60%,92%)] px-3 py-1 rounded-full">
              <BookOpen className="w-3.5 h-3.5" />
              Tutorial
            </span>
          </div>
          <h1 className="text-4xl font-bold text-foreground leading-tight mb-4">
            React Upgrade — React 18
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            React 18 was released in March 2022. The main change is how React handles the rendering of your application.
          </p>
        </div>

        {/* Nav buttons */}
        <div className="flex gap-3 mb-12">
          <button
            data-testid="button-prev"
            onClick={() => navigate("/get-started")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground bg-white hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            data-testid="button-next"
            onClick={() => navigate("/es6")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[hsl(187,100%,38%)] text-white text-sm font-medium hover:bg-[hsl(187,100%,32%)] transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Upgrade React */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Upgrade React
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            To upgrade to React 18, you simply install the latest version of{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">react</code> and{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">react-dom</code>:
          </p>

          <CodeBlock
            code={`npm i react@latest react-dom@latest`}
            language="bash"
          />
        </section>

        {/* New Root API */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            New Root API
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React 18 includes a new root API which provides better ergonomics for managing roots.
            The new root API also adds support for the new concurrent renderer, which allows you to
            opt-in to concurrent features.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="bg-muted px-4 py-2.5">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Before — React 17</p>
              </div>
              <div className="bg-[hsl(220,15%,12%)] p-4">
                <pre className="text-sm font-mono text-[hsl(187,70%,75%)] whitespace-pre-wrap">
{`import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <App />,
  document.getElementById('root')
);`}
                </pre>
              </div>
            </div>
            <div className="rounded-xl border-2 border-[hsl(187,100%,38%)] overflow-hidden">
              <div className="bg-[hsl(187,60%,92%)] px-4 py-2.5">
                <p className="text-xs font-bold text-[hsl(187,100%,30%)] uppercase tracking-wide">After — React 18</p>
              </div>
              <div className="bg-[hsl(220,15%,12%)] p-4">
                <pre className="text-sm font-mono text-[hsl(187,70%,75%)] whitespace-pre-wrap">
{`import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(
  document.getElementById('root')
);
root.render(<App />);`}
                </pre>
              </div>
            </div>
          </div>

          <div className="bg-[hsl(40,100%,97%)] border border-[hsl(40,90%,80%)] rounded-xl p-5">
            <p className="text-sm font-semibold text-[hsl(40,80%,40%)] mb-2">Note</p>
            <p className="text-sm text-[hsl(40,50%,35%)] leading-relaxed">
              If you do not upgrade to the new root API, your app will behave as it did with React 17.
              The legacy root API will be removed in a future version of React.
            </p>
          </div>
        </section>

        {/* What's New in React 18? */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            What's New in React 18?
          </h2>

          <div className="space-y-4">
            {[
              {
                title: "Concurrent React",
                desc: "Concurrent rendering is the foundation of React 18's new features. It lets React interrupt, pause, resume, or abandon a render.",
                color: "hsl(187,100%,38%)",
                bg: "hsl(187,60%,96%)",
              },
              {
                title: "Automatic Batching",
                desc: "React 18 batches more state updates together to improve performance. Previously, only updates inside React event handlers were batched.",
                color: "hsl(0,80%,50%)",
                bg: "hsl(0,80%,97%)",
              },
              {
                title: "Transitions",
                desc: "A new API to distinguish between urgent and non-urgent state updates using startTransition.",
                color: "hsl(220,80%,50%)",
                bg: "hsl(220,80%,97%)",
              },
              {
                title: "Suspense on the Server",
                desc: "React 18 adds support for Suspense on the server, which allows components to wait for some data before rendering.",
                color: "hsl(120,50%,40%)",
                bg: "hsl(120,50%,96%)",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-border p-5 flex gap-4"
                style={{ borderLeftWidth: "4px", borderLeftColor: item.color }}
              >
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* index.js Update */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Update Your{" "}
            <code className="text-[hsl(187,100%,35%)]">index.js</code>
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-6">
            To use React 18, update your{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">index.js</code>{" "}
            to use the new root API. Change the import from{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">react-dom</code> to{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">react-dom/client</code> and
            use <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">createRoot</code> instead
            of <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">render</code>.
          </p>

          <TryItBox
            title="Example"
            description="The new index.js with React 18:"
            code={`import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`}
          />
        </section>

        {/* Bottom navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-border mb-8">
          <button
            data-testid="button-prev-bottom"
            onClick={() => navigate("/get-started")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground bg-white hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            data-testid="button-next-bottom"
            onClick={() => navigate("/es6")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[hsl(187,100%,38%)] text-white text-sm font-medium hover:bg-[hsl(187,100%,32%)] transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Layout>
  );
}
