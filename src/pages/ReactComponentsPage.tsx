import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import CodeBlock from "@/components/CodeBlock";
import TryItBox from "@/components/TryItBox";

export default function ReactComponentsPage() {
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
          <span className="text-[hsl(187,100%,35%)] font-medium">Components</span>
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
            React Components
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Components are independent and reusable bits of code. They serve the same purpose
            as JavaScript functions, but work in isolation and return HTML.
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
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[hsl(187,100%,38%)] text-white text-sm font-medium hover:bg-[hsl(187,100%,32%)] transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Component Types */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Components
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Components come in two types, Class components and Function components. In this
            tutorial we will concentrate on Function components.
          </p>
          <div className="bg-[hsl(40,100%,97%)] border border-[hsl(40,90%,80%)] rounded-xl p-5 mb-4">
            <p className="text-sm font-semibold text-[hsl(40,80%,40%)] mb-1">Note</p>
            <p className="text-sm text-[hsl(40,50%,35%)] leading-relaxed">
              In older React code bases, you may find Class components primarily used. It is now
              suggested to use Function components along with Hooks, which were added in React 16.8.
              There is an optional section on Class components for your reference.
            </p>
          </div>
        </section>

        {/* Create a Component */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Create Your First Component
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            When creating a React component, the component's name{" "}
            <strong>MUST</strong> start with an upper case letter.
          </p>

          <h3 className="text-lg font-semibold text-foreground mb-4">Class Component</h3>
          <p className="text-base text-foreground leading-relaxed mb-4">
            A class component must include the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">extends React.Component</code>{" "}
            statement. This statement creates an inheritance to{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">React.Component</code> and
            gives your component access to{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">React.Component</code>'s functions.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The component also requires a{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">render()</code> method,
            this method returns HTML.
          </p>

          <TryItBox
            title="Example"
            description="Create a Class component called Car:"
            code={`class Car extends React.Component {
  render() {
    return <h2>Hi, I am a Car!</h2>;
  }
}`}
          />

          <h3 className="text-lg font-semibold text-foreground mt-8 mb-4">Function Component</h3>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Here is the same example as above, but created using a Function component instead.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            A Function component also returns HTML, and behaves much the same way as a Class
            component, but Function components can be written using much less code, are easier
            to understand.
          </p>

          <TryItBox
            title="Example"
            description="Create a Function component called Car:"
            code={`function Car() {
  return <h2>Hi, I am a Car!</h2>;
}`}
          />
        </section>

        {/* Rendering a Component */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Rendering a Component
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Now your React application has a component called Car, which returns an{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">&lt;h2&gt;</code> element.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            To use this component in your application, use similar syntax as normal HTML:{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">&lt;Car /&gt;</code>
          </p>

          <TryItBox
            title="Example"
            description="Display the Car component in the 'root' element:"
            code={`const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Car />);`}
          />
        </section>

        {/* Props */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Props
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Components can be passed as{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">props</code>, which stands
            for properties.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Props are like function arguments, and you send them into the component as attributes.
          </p>

          <TryItBox
            title="Example"
            description="Use an attribute to pass a color to the Car component, and use it in the render() function:"
            code={`function Car(props) {
  return <h2>I am a {props.color} Car!</h2>;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Car color="red" />);`}
          />
        </section>

        {/* Components in Components */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Components in Components
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-6">
            We can refer to components inside other components:
          </p>

          <TryItBox
            title="Example"
            description="Use the Car component inside the Garage component:"
            code={`function Car() {
  return <h2>I am a Car!</h2>;
}

function Garage() {
  return (
    <>
      <h1>Who lives in my Garage?</h1>
      <Car />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Garage />);`}
          />
        </section>

        {/* Components in Files */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Components in Files
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React is all about re-using code, and it can be smart to insert some of your components
            in separate files.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            To do that, create a new file with a{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">.js</code> file extension
            and put the code inside it. Note that the filename must start with an uppercase character.
          </p>

          <CodeBlock
            code={`function Car() {
  return <h2>Hi, I am a Car!</h2>;
}

export default Car;`}
            language="jsx"
            filename="Car.js"
          />

          <p className="text-base text-foreground leading-relaxed mt-6 mb-4">
            To be able to use the Car component, you have to import the file in your application.
          </p>

          <TryItBox
            title="Example"
            description="Now we import the 'Car.js' file in the application, and we can use the Car component as if it was created here:"
            code={`import React from 'react';
import ReactDOM from 'react-dom/client';
import Car from './Car.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Car />);`}
          />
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
