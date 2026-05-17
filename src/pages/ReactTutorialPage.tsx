import { ChevronLeft, ChevronRight, BookOpen, Code2, Zap } from "lucide-react";
import Layout from "@/components/Layout";
import CodeBlock from "@/components/CodeBlock";
import TryItBox from "@/components/TryItBox";

export default function ReactTutorialPage() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 py-10 lg:px-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <span>Tutorials</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[hsl(187,100%,35%)] font-medium">React</span>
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
            React Tutorial
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            React is a JavaScript library for building user interfaces. Learn React step by step
            with this comprehensive tutorial.
          </p>
        </div>

        {/* Navigation buttons */}
        <div className="flex gap-3 mb-12">
          <button
            data-testid="button-prev"
            disabled
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-muted-foreground bg-muted cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            data-testid="button-next"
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
          <ul className="space-y-3 text-base text-foreground leading-relaxed">
            {[
              "React is a JavaScript library created by Facebook.",
              "React is a User Interface (UI) library.",
              "React is a tool for building UI components.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 w-2 h-2 rounded-full bg-[hsl(187,100%,38%)] flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Try it yourself */}
        <TryItBox
          title="React Example"
          description="A simple React component that displays a greeting:"
          code={`import React from 'react';
import ReactDOM from 'react-dom/client';

function Hello(props) {
  return <h1>Hello World!</h1>;
}

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<Hello />);`}
        />

        {/* How to use */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            How to use the Tutorial
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            If you want to study these topics in a fixed order, you can follow the tutorial step by
            step using the "Next" and "Previous" buttons at the top and bottom of each page.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Alternatively you can use the navigation menu on the left side of each page.
          </p>
          <p className="text-base text-foreground leading-relaxed">
            If you are new to React, we recommend reading our tutorial in the order listed below.
          </p>
        </section>

        {/* What you should know */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            What You Should Already Know
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Before studying React, you should have a basic understanding of:
          </p>
          <ul className="space-y-3 text-base text-foreground">
            {["HTML & CSS", "JavaScript", "DOM (Document Object Model)", "ES6 (ECMAScript 2015+)", "Node.js & npm"].map(
              (item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[hsl(0,80%,50%)] flex-shrink-0" />
                  <span>{item}</span>
                </li>
              )
            )}
          </ul>
        </section>

        {/* React Introduction */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            React Introduction
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React, sometimes referred to as a frontend JavaScript framework, is a JavaScript library
            created by Facebook.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React is a tool for building UI components.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
            {[
              {
                icon: <Zap className="w-5 h-5" />,
                title: "Fast & Efficient",
                desc: "Uses a virtual DOM to update only what changes, making UI updates blazing fast.",
                color: "hsl(187,100%,38%)",
                bg: "hsl(187,60%,96%)",
              },
              {
                icon: <Code2 className="w-5 h-5" />,
                title: "Component-Based",
                desc: "Build encapsulated components that manage their own state, then compose them to make complex UIs.",
                color: "hsl(0,80%,50%)",
                bg: "hsl(0,80%,97%)",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="rounded-xl border border-border p-5 flex flex-col gap-3"
                style={{ borderLeftWidth: "4px", borderLeftColor: card.color }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: card.bg, color: card.color }}
                >
                  {card.icon}
                </div>
                <h3 className="font-semibold text-foreground">{card.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How does React work */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            How Does React Work?
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React creates a <strong className="font-semibold">VIRTUAL DOM</strong> in memory.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Instead of manipulating the browser's DOM directly, React creates a virtual DOM in memory,
            where it does all the necessary manipulating, before making the changes in the browser DOM.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React only changes what needs to be changed! React finds out what changes have been made,
            and changes only what needs to be changed.
          </p>

          <div className="bg-[hsl(210,20%,97%)] rounded-xl p-6 border border-border">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              React Rendering Flow
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              {["Your Code", "Virtual DOM", "Diff Algorithm", "Real DOM"].map((step, i, arr) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="bg-white border border-border rounded-lg px-4 py-2 text-sm font-medium text-foreground">
                    {step}
                  </div>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* React.JS History */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            React.JS History
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Current version of React.JS is V18.0.0 (April 2022). Initial Release to the Public
            (V0.3.0) was in July 2013.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React.JS was first used in 2011 for Facebook's Newsfeed feature.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Facebook Software Engineer, <strong className="font-semibold">Jordan Walke</strong>, created it.
          </p>
          <p className="text-base text-foreground leading-relaxed">
            Current main maintainer is Meta (Facebook) and an open-source developer community.
          </p>
        </section>

        {/* Getting started */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Setting Up a React Environment
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-6">
            To use React in production, you need npm which is included with Node.js.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            For a local setup, run the following in your terminal:
          </p>

          <CodeBlock
            code={`npx create-react-app my-react-app
cd my-react-app
npm start`}
            language="bash"
          />

          <p className="text-base text-foreground leading-relaxed mt-6 mb-4">
            Your browser should open automatically and display your new React app at{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">
              http://localhost:3000
            </code>
            .
          </p>
        </section>

        {/* Modify the React Application */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Modify the React Application
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Look in the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">my-react-app</code>{" "}
            directory, and you will find a{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">src</code> folder.
            Inside the <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">src</code>{" "}
            folder there is a file called{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">App.js</code>, open it
            and it will look like this:
          </p>

          <CodeBlock
            code={`import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;`}
            language="jsx"
            filename="src/App.js"
          />

          <TryItBox
            title="Example"
            description="Replace all the content inside the <div className='App'> with a <h1> element:"
            code={`function App() {
  return (
    <div className="App">
      <h1>Hello World!</h1>
    </div>
  );
}

export default App;`}
          />
        </section>

        {/* What's Next */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            What&apos;s Next?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { topic: "React ES6", desc: "Modern JavaScript features used in React", href: "/es6" },
              { topic: "React JSX", desc: "JavaScript XML syntax extension", href: "#" },
              { topic: "React Components", desc: "Building blocks of React applications", href: "#" },
              { topic: "React Props", desc: "Passing data between components", href: "#" },
              { topic: "React State", desc: "Managing dynamic data in components", href: "#" },
              { topic: "React Hooks", desc: "useState, useEffect, and more", href: "#" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                data-testid={`link-topic-${i}`}
                className="group flex items-center justify-between p-4 rounded-xl border border-border hover:border-[hsl(187,100%,38%)] hover:bg-[hsl(187,60%,98%)] transition-all duration-150"
              >
                <div>
                  <p className="font-semibold text-foreground group-hover:text-[hsl(187,100%,35%)] text-sm">
                    {item.topic}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-[hsl(187,100%,38%)] flex-shrink-0" />
              </a>
            ))}
          </div>
        </section>

        {/* Bottom navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-border mb-8">
          <button
            data-testid="button-prev-bottom"
            disabled
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-muted-foreground bg-muted cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            data-testid="button-next-bottom"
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
