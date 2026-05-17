import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import CodeBlock from "@/components/CodeBlock";
import TryItBox from "@/components/TryItBox";

export default function ReactGetStartedPage() {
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
          <span className="text-[hsl(187,100%,35%)] font-medium">Get Started</span>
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
            React Get Started
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            To use React in production, you need npm which is included with Node.js.
          </p>
        </div>

        {/* Nav buttons */}
        <div className="flex gap-3 mb-12">
          <button
            data-testid="button-prev"
            onClick={() => navigate("/intro")}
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

        {/* Setting Up */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Setting up a React Environment
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            If you have npx and Node.js installed, you can create a React application by using{" "}
            <strong>create-react-app</strong>.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            If you've previously installed{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">create-react-app</code>{" "}
            globally, it is recommended that you uninstall the package to ensure npx always uses
            the latest version of <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">create-react-app</code>.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            To uninstall, run this command:{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">npm uninstall -g create-react-app</code>.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Run this command to create a React application named <strong>my-react-app</strong>:
          </p>

          <CodeBlock
            code={`npx create-react-app my-react-app`}
            language="bash"
          />

          <div className="bg-[hsl(40,100%,97%)] border border-[hsl(40,90%,80%)] rounded-xl p-5 mt-4">
            <p className="text-sm font-semibold text-[hsl(40,80%,40%)] mb-1">Note</p>
            <p className="text-sm text-[hsl(40,50%,35%)] leading-relaxed">
              create-react-app will set up everything you need to run a React application.
            </p>
          </div>
        </section>

        {/* Run React App */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Run the React Application
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Run this command to move to the <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">my-react-app</code> directory:
          </p>

          <CodeBlock
            code={`cd my-react-app`}
            language="bash"
          />

          <p className="text-base text-foreground leading-relaxed mt-6 mb-4">
            Run this command to run the React application <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">my-react-app</code>:
          </p>

          <CodeBlock
            code={`npm start`}
            language="bash"
          />

          <p className="text-base text-foreground leading-relaxed mt-6">
            A new browser window will pop up with your newly created React App! If not, open your
            browser and type{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">localhost:3000</code>{" "}
            in the address bar.
          </p>
        </section>

        {/* Modify the React Application */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Modify the React Application
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            So far so good, but how do I change the content?
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Look in the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">my-react-app</code>{" "}
            directory, and you will find a{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">src</code> folder.
            Inside the <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">src</code>{" "}
            folder there is a file called{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">App.js</code>.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Open it and replace all the content with the following:
          </p>

          <TryItBox
            title="Example"
            description="Replace the content of App.js with:"
            code={`function App() {
  return (
    <div className="App">
      <h1>Hello World!</h1>
    </div>
  );
}

export default App;`}
          />

          <p className="text-base text-foreground leading-relaxed mt-4">
            Click Save and the result should be:{" "}
            <strong>Hello World!</strong>
          </p>
        </section>

        {/* What's in the src Folder? */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            What's in the <code className="text-[hsl(187,100%,35%)]">src</code> Folder?
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Your newly created React application has a{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">src</code> folder. This is where all your
            React files live. Let us simplify this folder to get a better understanding. Replace all
            the files in the <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">src</code> folder with these two files:
          </p>

          <CodeBlock
            code={`// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);`}
            language="jsx"
            filename="index.js"
          />

          <CodeBlock
            code={`// App.js
function App() {
  return <h1>Hello World!</h1>;
}

export default App;`}
            language="jsx"
            filename="App.js"
          />
        </section>

        {/* What's in the HTML Template? */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            What's in the HTML Template?
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            There is also an HTML file in the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">public</code> folder. You will notice that
            it has a single{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">&lt;div&gt;</code> in the body. This is
            where our React application will be rendered.
          </p>

          <CodeBlock
            code={`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>React App</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`}
            language="jsx"
            filename="public/index.html"
          />
        </section>

        {/* Bottom navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-border mb-8">
          <button
            data-testid="button-prev-bottom"
            onClick={() => navigate("/intro")}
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
