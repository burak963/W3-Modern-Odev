import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import CodeBlock from "@/components/CodeBlock";
import TryItBox from "@/components/TryItBox";

export default function ReactRenderPage() {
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
          <span className="text-[hsl(187,100%,35%)] font-medium">Render HTML</span>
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
            React Render HTML
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            React's goal is in many ways to render HTML in a web page. React renders HTML to
            the web page by using a function called{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">createRoot()</code>{" "}
            and its method{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">render()</code>.
          </p>
        </div>

        {/* Nav buttons */}
        <div className="flex gap-3 mb-12">
          <button
            data-testid="button-prev"
            onClick={() => navigate("/es6")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground bg-white hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            data-testid="button-next"
            onClick={() => navigate("/jsx")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[hsl(187,100%,38%)] text-white text-sm font-medium hover:bg-[hsl(187,100%,32%)] transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* The createRoot Function */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            The <code className="text-[hsl(187,100%,35%)]">createRoot</code> Function
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">createRoot()</code>{" "}
            function takes one argument, an HTML element.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            The purpose of the function is to define the HTML element where a React component
            should be displayed.
          </p>
        </section>

        {/* The render Method */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            The <code className="text-[hsl(187,100%,35%)]">render</code> Method
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-6">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">render()</code>{" "}
            method is then called to define the React component that should be rendered.
          </p>

          <TryItBox
            title="Example"
            description="Display a paragraph inside an element with the id of 'root':"
            code={`const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<p>Hello</p>);`}
          />

          <p className="text-base text-foreground leading-relaxed mt-6">
            The result is displayed in the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">&lt;div id="root"&gt;</code>{" "}
            element:
          </p>

          <CodeBlock
            code={`<body>
  <div id="root"></div>
</body>`}
            language="jsx"
            filename="public/index.html"
          />
        </section>

        {/* The Root Node */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            The Root Node
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The root node is the HTML element where you want to display the result.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            It is like a container for content managed by React.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            It does <strong>NOT</strong> have to be a{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">&lt;div&gt;</code>{" "}
            element and it does <strong>NOT</strong> have to have the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">id='root'</code>:
          </p>

          <TryItBox
            title="Example"
            description="The root node can be called whatever you like:"
            code={`<body>
  <header id="sandy"></header>
</body>`}
          />

          <p className="text-base text-foreground leading-relaxed mt-4 mb-4">
            Display the result in the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">&lt;header id="sandy"&gt;</code>{" "}
            element:
          </p>

          <TryItBox
            title="Example"
            code={`const container = document.getElementById('sandy');
const root = ReactDOM.createRoot(container);
root.render(<p>Hallo</p>);`}
          />
        </section>

        {/* What? Where? */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            What? Where?
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Note that the element id does not have to be called "root", but this is the standard
            convention.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            The HTML code in this tutorial uses JSX which allows you to write HTML tags inside
            the JavaScript code:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="rounded-xl border-2 border-[hsl(187,100%,38%)] overflow-hidden">
              <div className="bg-[hsl(187,60%,92%)] px-4 py-2.5">
                <p className="text-xs font-bold text-[hsl(187,100%,30%)] uppercase tracking-wide">index.js — What to render</p>
              </div>
              <div className="bg-[hsl(220,15%,12%)] p-4 overflow-x-auto">
                <pre className="text-sm font-mono text-[hsl(187,70%,75%)] whitespace-pre-wrap">{`import React from 'react';
import ReactDOM from 'react-dom/client';

const myElement = (
  <table>
    <tr>
      <th>Name</th>
    </tr>
    <tr>
      <td>John</td>
    </tr>
    <tr>
      <td>Elsa</td>
    </tr>
  </table>
);

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(myElement);`}</pre>
              </div>
            </div>
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="bg-muted px-4 py-2.5">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">index.html — Where to render</p>
              </div>
              <div className="bg-[hsl(220,15%,12%)] p-4 overflow-x-auto">
                <pre className="text-sm font-mono text-[hsl(187,70%,75%)] whitespace-pre-wrap">{`<!DOCTYPE html>
<html>
  <head>
    <title>React App</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`}</pre>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-border mb-8">
          <button
            data-testid="button-prev-bottom"
            onClick={() => navigate("/es6")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground bg-white hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            data-testid="button-next-bottom"
            onClick={() => navigate("/jsx")}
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
