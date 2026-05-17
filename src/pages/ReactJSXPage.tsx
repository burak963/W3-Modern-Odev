import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import CodeBlock from "@/components/CodeBlock";
import TryItBox from "@/components/TryItBox";

export default function ReactJSXPage() {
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
          <span className="text-[hsl(187,100%,35%)] font-medium">JSX</span>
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
            React JSX
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            JSX stands for JavaScript XML. JSX allows us to write HTML in React.
            JSX makes it easier to write and add HTML in React.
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
            onClick={() => navigate("/components")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[hsl(187,100%,38%)] text-white text-sm font-medium hover:bg-[hsl(187,100%,32%)] transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Coding JSX */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Coding JSX
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            JSX allows us to write HTML elements in JavaScript and place them in the DOM without
            any <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">createElement()</code>{" "}
            and/or <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">appendChild()</code> methods.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            JSX converts HTML tags into react elements. You are not required to use JSX, but JSX
            makes it easier to write React applications.
          </p>

          <p className="text-base text-foreground leading-relaxed mb-4">Here are two examples. The first uses JSX and the second does not:</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="rounded-xl border-2 border-[hsl(187,100%,38%)] overflow-hidden">
              <div className="bg-[hsl(187,60%,92%)] px-4 py-2.5">
                <p className="text-xs font-bold text-[hsl(187,100%,30%)] uppercase tracking-wide">With JSX</p>
              </div>
              <div className="bg-[hsl(220,15%,12%)] p-4 overflow-x-auto">
                <pre className="text-sm font-mono text-[hsl(187,70%,75%)] whitespace-pre-wrap">{`const myElement = <h1>I Love JSX!</h1>;

const root = ReactDOM.createRoot(
  document.getElementById('root')
);
root.render(myElement);`}</pre>
              </div>
            </div>
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="bg-muted px-4 py-2.5">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Without JSX</p>
              </div>
              <div className="bg-[hsl(220,15%,12%)] p-4 overflow-x-auto">
                <pre className="text-sm font-mono text-[hsl(187,70%,75%)] whitespace-pre-wrap">{`const myElement = React.createElement(
  'h1',
  {},
  'I do not use JSX!'
);

const root = ReactDOM.createRoot(
  document.getElementById('root')
);
root.render(myElement);`}</pre>
              </div>
            </div>
          </div>

          <p className="text-base text-foreground leading-relaxed">
            As you can see in the first example, JSX allows us to write HTML directly within the
            JavaScript code. JSX is an extension of the JavaScript language based on ES6, and is
            translated into regular JavaScript at runtime.
          </p>
        </section>

        {/* Expressions in JSX */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Expressions in JSX
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-6">
            With JSX you can write expressions inside curly braces{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">{"{ }"}</code>.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            The expression can be a React variable, or property, or any other valid JavaScript expression.
            JSX will execute the expression and return the result:
          </p>

          <TryItBox
            title="Example"
            description="Execute the expression 5 + 5:"
            code={`const myElement = <h1>React is {5 + 5} times better with JSX</h1>;`}
          />
        </section>

        {/* Inserting a Large Block of HTML */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Inserting a Large Block of HTML
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-6">
            To write HTML on multiple lines, put the HTML inside parentheses:
          </p>

          <TryItBox
            title="Example"
            description="Create a list with three list items:"
            code={`const myElement = (
  <ul>
    <li>Apples</li>
    <li>Bananas</li>
    <li>Cherries</li>
  </ul>
);`}
          />
        </section>

        {/* One Top Level Element */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            One Top Level Element
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The HTML code must be wrapped in ONE top level element.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            So if you like to write two paragraphs, you must put them inside a parent element, like a{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">div</code> element:
          </p>

          <TryItBox
            title="Example"
            description="Wrap two paragraphs inside one DIV element:"
            code={`const myElement = (
  <div>
    <p>I am a paragraph.</p>
    <p>I am a paragraph too.</p>
  </div>
);`}
          />

          <div className="bg-[hsl(0,80%,97%)] border border-[hsl(0,80%,85%)] rounded-xl p-5 my-4">
            <p className="text-sm font-semibold text-[hsl(0,70%,45%)] mb-1">Error</p>
            <p className="text-sm text-[hsl(0,60%,40%)] leading-relaxed mb-3">
              JSX will throw an error if the HTML is not correct, or if the HTML misses a parent element.
            </p>
            <CodeBlock
              code={`// This will cause an error:
const myElement = (
  <p>I am a paragraph.</p>
  <p>I am a paragraph too.</p>
);`}
              language="jsx"
            />
          </div>

          <p className="text-base text-foreground leading-relaxed mt-6 mb-4">
            Alternatively, you can use a "fragment" to wrap multiple lines. This will prevent
            unnecessarily adding extra nodes to the DOM.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            A fragment looks like an empty HTML tag:{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">{"<></>"}</code>
          </p>

          <TryItBox
            title="Example"
            description="Wrap two paragraphs inside a fragment:"
            code={`const myElement = (
  <>
    <p>I am a paragraph.</p>
    <p>I am a paragraph too.</p>
  </>
);`}
          />
        </section>

        {/* Elements Must be Closed */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Elements Must be Closed
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-6">
            JSX follows XML rules, and therefore HTML elements must be properly closed.
          </p>

          <TryItBox
            title="Example"
            description="Close empty elements with />:"
            code={`const myElement = <input type="text" />;`}
          />

          <div className="bg-[hsl(40,100%,97%)] border border-[hsl(40,90%,80%)] rounded-xl p-5 mt-4">
            <p className="text-sm font-semibold text-[hsl(40,80%,40%)] mb-1">Note</p>
            <p className="text-sm text-[hsl(40,50%,35%)] leading-relaxed">
              JSX will throw an error if the HTML is not properly closed.
            </p>
          </div>
        </section>

        {/* Attribute class = className */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Attribute <code className="text-[hsl(187,100%,35%)]">class</code> = <code className="text-[hsl(0,80%,50%)]">className</code>
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">class</code> attribute
            is a much used attribute in HTML, but since JSX is rendered as JavaScript, and the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">class</code> keyword is
            a reserved word in JavaScript, you are not allowed to use it in JSX.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Use attribute <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">className</code> instead.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            JSX solved this by using{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">className</code> instead.
            When JSX is rendered, it translates{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">className</code> attributes
            into <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">class</code> attributes.
          </p>

          <TryItBox
            title="Example"
            description="Use attribute className instead of class in JSX:"
            code={`const myElement = <h1 className="myclass">Hello World</h1>;`}
          />
        </section>

        {/* Conditions */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Conditions — if statements
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React supports{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">if</code> statements,
            but not inside JSX.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            To be able to use conditional statements in JSX, you should put the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">if</code> statements
            outside of the JSX, or you could use a ternary expression instead:
          </p>

          <p className="text-base font-medium text-foreground mb-3">Option 1 — Write if statements outside of the JSX code:</p>
          <TryItBox
            title="Example"
            code={`const x = 5;
let text = "Goodbye";
if (x < 10) {
  text = "Hello";
}

const myElement = <h1>{text}</h1>;`}
          />

          <p className="text-base font-medium text-foreground mt-6 mb-3">Option 2 — Use ternary expressions instead:</p>
          <TryItBox
            title="Example"
            code={`const x = 5;

const myElement = <h1>{(x) < 10 ? "Hello" : "Goodbye"}</h1>;`}
          />

          <div className="bg-[hsl(40,100%,97%)] border border-[hsl(40,90%,80%)] rounded-xl p-5 mt-4">
            <p className="text-sm font-semibold text-[hsl(40,80%,40%)] mb-1">Note</p>
            <p className="text-sm text-[hsl(40,50%,35%)] leading-relaxed">
              Note that in order to embed a JavaScript expression inside JSX, the JavaScript must be
              wrapped with curly braces,{" "}
              <code className="bg-[hsl(40,60%,90%)] px-1.5 py-0.5 rounded text-xs font-mono">{"{ }"}</code>.
            </p>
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
            onClick={() => navigate("/components")}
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
