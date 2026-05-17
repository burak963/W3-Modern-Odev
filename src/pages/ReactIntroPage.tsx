import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import TryItBox from "@/components/TryItBox";

export default function ReactIntroPage() {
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
          <span className="text-[hsl(187,100%,35%)] font-medium">Intro</span>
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
            React Introduction
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            React is a JavaScript library for building user interfaces.
          </p>
        </div>

        {/* Nav buttons */}
        <div className="flex gap-3 mb-12">
          <button
            data-testid="button-prev"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground bg-white hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            data-testid="button-next"
            onClick={() => navigate("/get-started")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[hsl(187,100%,38%)] text-white text-sm font-medium hover:bg-[hsl(187,100%,32%)] transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* What is React */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            What is React?
          </h2>
          <ul className="space-y-3 text-base text-foreground mb-6">
            {[
              "React is a JavaScript library created by Facebook.",
              "React is a User Interface (UI) library.",
              "React is a tool for building UI components.",
              "React is used to build single-page applications.",
              "React allows us to create reusable UI components.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-[hsl(187,100%,38%)] flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* How does React Work */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            How does React Work?
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React creates a <strong>VIRTUAL DOM</strong> in memory.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Instead of manipulating the browser's DOM directly, React creates a virtual DOM in memory,
            where it does all the necessary manipulating, before making the changes in the browser DOM.
          </p>
          <p className="text-base text-foreground leading-relaxed">
            React only changes what needs to be changed! React finds out what changes have been made,
            and changes only what needs to be changed.
          </p>
        </section>

        {/* React.JS History */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            React.JS History
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Current version of React.JS is <strong>V18.0.0</strong> (April 2022).
            Initial Release to the Public (V0.3.0) was in July 2013.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React.JS was first used in 2011 for Facebook's Newsfeed feature.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Facebook Software Engineer, <strong>Jordan Walke</strong>, created it.
          </p>
          <p className="text-base text-foreground leading-relaxed">
            Current main maintainer is Meta (Facebook) and an open-source developer community.
          </p>
        </section>

        {/* Getting Started */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Getting Started
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            To use React in production, you need npm which is included with{" "}
            <a href="#" className="text-[hsl(187,100%,35%)] hover:underline">Node.js</a>.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            To get an overview of what React is, you can write React directly in HTML.
            But in order to use React in production, you need npm and{" "}
            <a href="#" className="text-[hsl(187,100%,35%)] hover:underline">Node.js</a> installed.
          </p>

          <TryItBox
            title="React Directly in HTML"
            description="The quickest way to start using React is to include the CDN links in your HTML file:"
            code={`<!DOCTYPE html>
<html>
  <head>
    <script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  </head>
  <body>
    <div id="mydiv"></div>
    <script type="text/babel">
      function Hello() {
        return <h1>Hello World!</h1>;
      }
      const container = document.getElementById('mydiv');
      const root = ReactDOM.createRoot(container);
      root.render(<Hello />)
    </script>
  </body>
</html>`}
          />
        </section>

        {/* Bottom navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-border mb-8">
          <button
            data-testid="button-prev-bottom"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground bg-white hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            data-testid="button-next-bottom"
            onClick={() => navigate("/get-started")}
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
