import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import CodeBlock from "@/components/CodeBlock";
import TryItBox from "@/components/TryItBox";

export default function ReactEventsPage() {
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
          <span className="text-[hsl(187,100%,35%)] font-medium">Events</span>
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
            React Events
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Just like HTML DOM events, React can perform actions based on user events.
            React has the same events as HTML: click, change, mouseover etc.
          </p>
        </div>

        {/* Nav buttons */}
        <div className="flex gap-3 mb-12">
          <button
            data-testid="button-prev"
            onClick={() => navigate("/props")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground bg-white hover:bg-muted transition-colors"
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

        {/* Adding Events */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Adding Events
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React events are written in camelCase syntax:{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">onClick</code>{" "}
            instead of{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">onclick</code>.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            React event handlers are written inside curly braces:{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">onClick={"{shoot}"}</code>{" "}
            instead of{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">onclick="shoot()"</code>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="bg-[hsl(0,80%,50%)] px-4 py-2">
                <p className="text-xs font-bold text-white uppercase tracking-wide">React</p>
              </div>
              <div className="p-4 bg-[hsl(220,15%,12%)]">
                <code className="text-sm font-mono text-[hsl(187,70%,75%)]">
                  {"<button onClick={shoot}>Take the shot!</button>"}
                </code>
              </div>
            </div>
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="bg-muted px-4 py-2">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">HTML</p>
              </div>
              <div className="p-4 bg-[hsl(220,15%,12%)]">
                <code className="text-sm font-mono text-[hsl(187,70%,75%)]">
                  {'<button onclick="shoot()">Take the shot!</button>'}
                </code>
              </div>
            </div>
          </div>

          <TryItBox
            title="Example"
            description="Put the shoot function inside a Football component:"
            code={`function Football() {
  const shoot = () => {
    alert("Great Shot!");
  }

  return (
    <button onClick={shoot}>Take the shot!</button>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Football />);`}
          />
        </section>

        {/* Passing Arguments */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Passing Arguments
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-6">
            To pass an argument to an event handler, use an arrow function.
          </p>

          <TryItBox
            title="Example"
            description="Send 'Goal!' as a parameter to the shoot function, using arrow function:"
            code={`function Football() {
  const shoot = (a) => {
    alert(a);
  }

  return (
    <button onClick={() => shoot("Goal!")}>Take the shot!</button>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Football />);`}
          />
        </section>

        {/* React Event Object */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            React Event Object
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Event handlers have access to the React event that triggered the function.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            In our example the event is the "click" event.
          </p>

          <TryItBox
            title="Example"
            description="Arrow function: Sending the event object manually:"
            code={`function Football() {
  const shoot = (a, b) => {
    alert(b.type);
    /*
    'b' represents the React event that triggered the function,
    in this case the 'click' event
    */
  }

  return (
    <button onClick={(event) => shoot("Goal!", event)}>Take the shot!</button>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Football />);`}
          />
        </section>

        {/* Bottom navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-border mb-8">
          <button
            data-testid="button-prev-bottom"
            onClick={() => navigate("/props")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground bg-white hover:bg-muted transition-colors"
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
