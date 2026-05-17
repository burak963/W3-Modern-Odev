import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import CodeBlock from "@/components/CodeBlock";
import TryItBox from "@/components/TryItBox";

export default function ReactClassPage() {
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
          <span className="text-[hsl(187,100%,35%)] font-medium">Class</span>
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
            React Class Components
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Before React 16.8, Class components were the only way to track state and lifecycle
            on a React component. Function components were considered "state-less".
          </p>
        </div>

        {/* Nav buttons */}
        <div className="flex gap-3 mb-12">
          <button
            data-testid="button-prev"
            onClick={() => navigate("/components")}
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

        {/* React Components */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            React Components
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            With the addition of Hooks, Function components are now almost equivalent to Class
            components. The differences are so minor that you will probably never need to use a
            Class component in React.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Even though Function components are preferred, there are no current plans on removing
            Class components from React.
          </p>
          <p className="text-base text-foreground leading-relaxed">
            This section will give you an overview of how to use Class components in React.
          </p>
          <div className="bg-[hsl(40,100%,97%)] border border-[hsl(40,90%,80%)] rounded-xl p-5 mt-6">
            <p className="text-sm font-semibold text-[hsl(40,80%,40%)] mb-1">Note</p>
            <p className="text-sm text-[hsl(40,50%,35%)] leading-relaxed">
              Feel free to skip this section, and use Function components instead.
            </p>
          </div>
        </section>

        {/* Create a Class Component */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Create a Class Component
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            When creating a React component, the component's name must start with an upper case letter.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The component has to include the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">extends React.Component</code>{" "}
            statement, this statement creates an inheritance to{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">React.Component</code>, and gives
            your component access to{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">React.Component</code>'s functions.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            The component also requires a{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">render()</code> method, this method
            returns HTML.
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

          <p className="text-base text-foreground leading-relaxed mt-6 mb-4">
            Now your React application has a component called Car, which returns a{" "}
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

        {/* Component Constructor */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Component Constructor
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            If there is a{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">constructor()</code> function in
            your component, this function will be called when the component gets initiated.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The constructor function is where you initiate the component's properties.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            In React, component properties should be kept in an object called{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code>.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            You will learn more about <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code>{" "}
            later in this tutorial.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            The constructor function is also where you honor the inheritance of the parent component
            by including the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">super()</code> statement, which
            executes the parent component's constructor function, and your component has access to
            all the functions of the parent component (
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">React.Component</code>).
          </p>

          <TryItBox
            title="Example"
            description="Create a constructor function in the Car component, and add a color property:"
            code={`class Car extends React.Component {
  constructor() {
    super();
    this.state = {color: "red"};
  }
  render() {
    return <h2>I am a {this.state.color} Car!</h2>;
  }
}`}
          />
        </section>

        {/* Props */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Props
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Another way of handling component properties is by using{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">props</code>.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Props are like function arguments, and you send them into the component as attributes.
          </p>

          <TryItBox
            title="Example"
            description="Use an attribute to pass a color to the Car component, and use it in the render() function:"
            code={`class Car extends React.Component {
  render() {
    return <h2>I am a {this.props.color} Car!</h2>;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Car color="red" />);`}
          />
        </section>

        {/* Props in the Constructor */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Props in the Constructor
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            If your component has a constructor function, the props should always be passed to the
            constructor and also to the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">React.Component</code> via the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">super()</code> method.
          </p>

          <TryItBox
            title="Example"
            code={`class Car extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return <h2>I am a {this.props.model}!</h2>;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Car model="Mustang" />);`}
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
            code={`class Car extends React.Component {
  render() {
    return <h2>I am a Car!</h2>;
  }
}

class Garage extends React.Component {
  render() {
    return (
      <div>
        <h1>Who lives in my Garage?</h1>
        <Car />
      </div>
    );
  }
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
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">.js</code> file extension and
            put the code inside it:
          </p>

          <CodeBlock
            code={`class Car extends React.Component {
  render() {
    return <h2>Hi, I am a Car!</h2>;
  }
}

export default Car;`}
            language="jsx"
            filename="Car.js"
          />

          <p className="text-base text-foreground leading-relaxed mt-6 mb-6">
            To be able to use the Car component, you have to import the file in your application.
          </p>

          <TryItBox
            title="Example"
            description="Now we import the 'Car.js' file in the application:"
            code={`import React from 'react';
import ReactDOM from 'react-dom/client';
import Car from './Car.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Car />);`}
          />
        </section>

        {/* Class Component State */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            React Class Component State
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React Class components have a built-in{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code> object.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            You might have noticed that we used{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code> earlier in the
            component constructor section.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code> object is
            where you store property values that belong to the component.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            When the <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code> object
            changes, the component re-renders.
          </p>

          <h3 className="text-lg font-semibold text-foreground mb-4">Creating the state Object</h3>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The state object is initialized in the constructor:
          </p>

          <TryItBox
            title="Example"
            description="Specify the state object in the constructor method:"
            code={`class Car extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      brand: "Ford",
      model: "Mustang",
      color: "red",
      year: 1964
    };
  }
  render() {
    return (
      <div>
        <h1>My {this.state.brand}</h1>
        <p>
          It is a {this.state.color} {this.state.model}
          from {this.state.year}.
        </p>
      </div>
    );
  }
}`}
          />

          <h3 className="text-lg font-semibold text-foreground mt-8 mb-4">Using the state Object</h3>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Refer to the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code> object anywhere
            in the component by using the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">this.state.propertyname</code>{" "}
            syntax.
          </p>

          <h3 className="text-lg font-semibold text-foreground mb-4">Changing the state Object</h3>
          <p className="text-base text-foreground leading-relaxed mb-4">
            To change a value in the state object, use the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">this.setState()</code> method.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            When a value in the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code> object changes,
            the component will re-render, meaning that the output will change according to the new value(s).
          </p>

          <TryItBox
            title="Example"
            description="Add a button with an onClick event that will change the color property:"
            code={`class Car extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      brand: "Ford",
      model: "Mustang",
      color: "red",
      year: 1964
    };
  }
  changeColor = () => {
    this.setState({color: "blue"});
  }
  render() {
    return (
      <div>
        <h1>My {this.state.brand}</h1>
        <p>
          It is a {this.state.color} {this.state.model}
          from {this.state.year}.
        </p>
        <button
          type="button"
          onClick={this.changeColor}
        >
          Change color
        </button>
      </div>
    );
  }
}`}
          />

          <div className="bg-[hsl(40,100%,97%)] border border-[hsl(40,90%,80%)] rounded-xl p-5 mt-4">
            <p className="text-sm font-semibold text-[hsl(40,80%,40%)] mb-1">Note</p>
            <p className="text-sm text-[hsl(40,50%,35%)] leading-relaxed">
              Always use the{" "}
              <code className="bg-[hsl(40,60%,90%)] px-1.5 py-0.5 rounded text-xs font-mono">setState()</code>{" "}
              method to change the state object, it will ensure that the component knows it has been
              updated and calls the render() method (and all the other lifecycle methods).
            </p>
          </div>
        </section>

        {/* Lifecycle of Components */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Lifecycle of Components
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Each component in React has a lifecycle which you can monitor and manipulate during its
            three main phases.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            The three phases are: <strong>Mounting</strong>, <strong>Updating</strong>, and{" "}
            <strong>Unmounting</strong>.
          </p>

          {/* Phases overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {[
              {
                phase: "Mounting",
                desc: "Putting elements into the DOM.",
                color: "hsl(187,100%,38%)",
                bg: "hsl(187,60%,96%)",
                methods: ["constructor()", "getDerivedStateFromProps()", "render()", "componentDidMount()"],
              },
              {
                phase: "Updating",
                desc: "A component is updated whenever there is a change in state or props.",
                color: "hsl(0,80%,50%)",
                bg: "hsl(0,80%,97%)",
                methods: ["getDerivedStateFromProps()", "shouldComponentUpdate()", "render()", "getSnapshotBeforeUpdate()", "componentDidUpdate()"],
              },
              {
                phase: "Unmounting",
                desc: "Removing a component from the DOM.",
                color: "hsl(220,80%,50%)",
                bg: "hsl(220,80%,97%)",
                methods: ["componentWillUnmount()"],
              },
            ].map((item) => (
              <div
                key={item.phase}
                className="rounded-xl border border-border p-5"
                style={{ borderTopWidth: "4px", borderTopColor: item.color }}
              >
                <h3 className="font-bold text-base text-foreground mb-1" style={{ color: item.color }}>
                  {item.phase}
                </h3>
                <p className="text-xs text-muted-foreground mb-3 leading-snug">{item.desc}</p>
                <ul className="space-y-1.5">
                  {item.methods.map((m) => (
                    <li key={m}>
                      <code className="text-xs font-mono bg-muted px-2 py-0.5 rounded text-foreground">{m}</code>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Mounting */}
          <h3 className="text-xl font-bold text-foreground mb-4">Mounting</h3>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Mounting means putting elements into the DOM. React has four built-in methods that
            gets called, in this order, when mounting a component:
          </p>
          <ol className="space-y-2 mb-6">
            {[
              { name: "constructor()", note: "required" },
              { name: "getDerivedStateFromProps()", note: "" },
              { name: "render()", note: "required" },
              { name: "componentDidMount()", note: "" },
            ].map((m, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[hsl(187,60%,92%)] text-[hsl(187,100%,30%)] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">{m.name}</code>
                {m.note && (
                  <span className="text-xs font-semibold text-[hsl(0,80%,50%)] uppercase">{m.note}</span>
                )}
              </li>
            ))}
          </ol>

          <p className="text-base text-foreground leading-relaxed mb-4">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">render()</code> method
            is required and will always be called, the others are optional and will be called if you
            define them.
          </p>

          <h4 className="text-base font-semibold text-foreground mt-6 mb-3">constructor</h4>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">constructor()</code> method
            is called before anything else, when the component is initiated, and it is the natural
            place to set up the initial{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code> and other initial values.
          </p>

          <TryItBox
            title="Example"
            description="The constructor method is called, by React, every time you make a component:"
            code={`class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  render() {
    return (
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Header />);`}
          />

          <h4 className="text-base font-semibold text-foreground mt-8 mb-3">getDerivedStateFromProps</h4>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">getDerivedStateFromProps()</code>{" "}
            method is called right before rendering the element(s) in the DOM. This is the natural
            place to set the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code> object based on
            the initial <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">props</code>.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            It takes{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code> as an argument,
            and returns an object with changes to the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code>.
          </p>

          <TryItBox
            title="Example"
            description="The favoritecolor is set based on the favcol attribute:"
            code={`class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  static getDerivedStateFromProps(props, state) {
    return {favoritecolor: props.favcol};
  }
  render() {
    return (
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Header favcol="yellow" />);`}
          />

          <h4 className="text-base font-semibold text-foreground mt-8 mb-3">render</h4>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">render()</code> method is
            required, and is the method that actually outputs the HTML to the DOM.
          </p>

          <h4 className="text-base font-semibold text-foreground mt-8 mb-3">componentDidMount</h4>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">componentDidMount()</code>{" "}
            method is called after the component is rendered.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            This is where you run statements that require that the component is already placed in the DOM.
          </p>

          <TryItBox
            title="Example"
            description="At first my favorite color is red, but give me a second, and it is yellow instead:"
            code={`class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  componentDidMount() {
    setTimeout(() => {
      this.setState({favoritecolor: "yellow"})
    }, 1000)
  }
  render() {
    return (
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Header />);`}
          />

          {/* Updating */}
          <h3 className="text-xl font-bold text-foreground mt-12 mb-4">Updating</h3>
          <p className="text-base text-foreground leading-relaxed mb-6">
            The next phase in the lifecycle is when a component is <em>updated</em>. A component is
            updated whenever there is a change in the component's{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">state</code> or{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">props</code>.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            React has five built-in methods that gets called, in this order, when a component is updated:
          </p>
          <ol className="space-y-2 mb-8">
            {[
              "getDerivedStateFromProps()",
              "shouldComponentUpdate()",
              "render()",
              "getSnapshotBeforeUpdate()",
              "componentDidUpdate()",
            ].map((m, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[hsl(0,80%,95%)] text-[hsl(0,80%,45%)] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">{m}</code>
              </li>
            ))}
          </ol>

          <h4 className="text-base font-semibold text-foreground mb-3">shouldComponentUpdate</h4>
          <p className="text-base text-foreground leading-relaxed mb-4">
            In the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">shouldComponentUpdate()</code>{" "}
            method you can return a Boolean value that specifies whether React should continue with
            the rendering or not. The default value is{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">true</code>.
          </p>

          <TryItBox
            title="Example"
            description="Return false to stop the component from updating:"
            code={`class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  shouldComponentUpdate() {
    return false;
  }
  changeColor = () => {
    this.setState({favoritecolor: "blue"});
  }
  render() {
    return (
      <div>
        <h1>My Favorite Color is {this.state.favoritecolor}</h1>
        <button type="button" onClick={this.changeColor}>Change color</button>
      </div>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Header />);`}
          />

          <h4 className="text-base font-semibold text-foreground mt-8 mb-3">componentDidUpdate</h4>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">componentDidUpdate()</code>{" "}
            method is called after the component is updated in the DOM.
          </p>

          <TryItBox
            title="Example"
            description="The componentDidUpdate method is called after the update has been rendered in the DOM:"
            code={`class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  componentDidUpdate() {
    document.getElementById("mydiv").innerHTML =
      "The updated favorite is " + this.state.favoritecolor;
  }
  changeColor = () => {
    this.setState({favoritecolor: "blue"});
  }
  render() {
    return (
      <div>
        <h1>My Favorite Color is {this.state.favoritecolor}</h1>
        <button type="button" onClick={this.changeColor}>Change color</button>
        <div id="mydiv"></div>
      </div>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Header />);`}
          />

          {/* Unmounting */}
          <h3 className="text-xl font-bold text-foreground mt-12 mb-4">Unmounting</h3>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The next phase in the lifecycle is when a component is removed from the DOM, or{" "}
            <em>unmounting</em> as React likes to call it.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            React has only one built-in method that gets called when a component is unmounted:
          </p>
          <ul className="space-y-2 mb-8">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[hsl(220,80%,50%)] flex-shrink-0" />
              <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">componentWillUnmount()</code>
            </li>
          </ul>

          <h4 className="text-base font-semibold text-foreground mb-3">componentWillUnmount</h4>
          <p className="text-base text-foreground leading-relaxed mb-6">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">componentWillUnmount()</code>{" "}
            method is called when the component is about to be removed from the DOM.
          </p>

          <TryItBox
            title="Example"
            description="Click the button to delete the header component:"
            code={`class Container extends React.Component {
  constructor(props) {
    super(props);
    this.state = {show: true};
  }
  delHeader = () => {
    this.setState({show: false});
  }
  render() {
    let myheader;
    if (this.state.show) {
      myheader = <Child />;
    }
    return (
      <div>
        {myheader}
        <button type="button" onClick={this.delHeader}>Delete Header</button>
      </div>
    );
  }
}

class Child extends React.Component {
  componentWillUnmount() {
    alert("The component named Header is about to be unmounted.");
  }
  render() {
    return (
      <h1>Hello World!</h1>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Container />);`}
          />
        </section>

        {/* Bottom navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-border mb-8">
          <button
            data-testid="button-prev-bottom"
            onClick={() => navigate("/components")}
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
