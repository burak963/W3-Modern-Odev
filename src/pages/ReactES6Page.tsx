import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import CodeBlock from "@/components/CodeBlock";
import TryItBox from "@/components/TryItBox";

const es6Features = [
  "Classes",
  "Arrow Functions",
  "Variables (let, const, var)",
  "Array Methods (.map())",
  "Destructuring",
  "Modules (import / export)",
  "Ternary Operator",
  "Spread Operator",
];

export default function ReactES6Page() {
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
          <span className="text-[hsl(187,100%,35%)] font-medium">ES6</span>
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
            React ES6
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            ES6 stands for ECMAScript 6. ECMAScript was created to standardize JavaScript, and ES6 is
            the 6th version of ECMAScript — published in 2015 and is also known as ECMAScript 2015.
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
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[hsl(187,100%,38%)] text-white text-sm font-medium hover:bg-[hsl(187,100%,32%)] transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Why ES6? */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Why ES6?
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            React uses ES6, and you should be familiar with some of the new features like:
          </p>
          <ul className="space-y-3 text-base text-foreground">
            {es6Features.map((feature, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[hsl(187,100%,38%)] flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Classes */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Classes
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            ES6 introduced classes. A class is a type of function, but instead of using the keyword{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">function</code> to initiate it,
            we use the keyword <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">class</code>,
            and the properties are assigned inside a <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">constructor()</code> method.
          </p>

          <TryItBox
            title="Example"
            description="A simple class constructor:"
            code={`class Car {
  constructor(name) {
    this.brand = name;
  }
}

const mycar = new Car("Ford");`}
          />

          <h3 className="text-lg font-semibold text-foreground mt-8 mb-4">Class Inheritance</h3>
          <p className="text-base text-foreground leading-relaxed mb-4">
            To create a class inheritance, use the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">extends</code> keyword.
            A class created with a class inheritance inherits all the methods from another class.
          </p>

          <TryItBox
            title="Example"
            description="Create a class named 'Model' which will inherit the methods from the 'Car' class:"
            code={`class Car {
  constructor(name) {
    this.brand = name;
  }

  present() {
    return 'I have a ' + this.brand;
  }
}

class Model extends Car {
  constructor(name, mod) {
    super(name);
    this.model = mod;
  }
  show() {
    return this.present() + ', it is a ' + this.model;
  }
}

const mycar = new Model("Ford", "Mustang");`}
          />
        </section>

        {/* Arrow Functions */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Arrow Functions
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Arrow functions allow us to write shorter function syntax:
          </p>

          <TryItBox
            title="Before"
            description="Regular function syntax:"
            code={`hello = function() {
  return "Hello World!";
}`}
          />

          <TryItBox
            title="With Arrow Function"
            description="Arrow function syntax:"
            code={`hello = () => {
  return "Hello World!";
}`}
          />

          <p className="text-base text-foreground leading-relaxed mt-6 mb-4">
            It gets shorter! If the function has only one statement, and the statement returns a value,
            you can remove the brackets <em>and</em> the <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">return</code> keyword:
          </p>

          <TryItBox
            title="Arrow Functions Return Value by Default"
            code={`hello = () => "Hello World!";`}
          />

          <div className="bg-[hsl(40,100%,97%)] border border-[hsl(40,90%,80%)] rounded-xl p-5 my-6">
            <p className="text-sm font-semibold text-[hsl(40,80%,40%)] mb-2">Note</p>
            <p className="text-sm text-[hsl(40,50%,35%)] leading-relaxed">
              This works only if the function has only <em>one</em> statement.
            </p>
          </div>

          <p className="text-base text-foreground leading-relaxed mb-4">
            If you have parameters, you pass them inside the parentheses:
          </p>

          <TryItBox
            title="Arrow Function With Parameters"
            code={`hello = (val) => "Hello " + val;`}
          />

          <h3 className="text-lg font-semibold text-foreground mt-8 mb-4">
            What About <code className="text-[hsl(187,100%,35%)]">this</code>?
          </h3>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The handling of <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">this</code> is
            also different in arrow functions compared to regular functions.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            In short, with arrow functions there are no binding of{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">this</code>.
          </p>
          <p className="text-base text-foreground leading-relaxed">
            In regular functions the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">this</code> keyword
            represented the object that called the function, which could be the window, the document,
            a button or whatever. With arrow functions the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">this</code> keyword always
            represents the object that defined the arrow function.
          </p>
        </section>

        {/* Variables */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Variables
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Before ES6 there was only one way of defining your variables: with the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">var</code> keyword.
            If you did not define them, they would be assigned to the global object. Unless you were
            in strict mode, then you would get an error if your variables were undefined.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Now, with ES6, there are three ways of defining your variables:{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">var</code>,{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">let</code>, and{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">const</code>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[
              {
                keyword: "var",
                scope: "Function scope",
                desc: "If you use var outside of a function, it belongs to the global scope.",
                color: "hsl(0,80%,50%)",
                bg: "hsl(0,80%,97%)",
              },
              {
                keyword: "let",
                scope: "Block scope",
                desc: "If you use let inside of a block, i.e. a for loop, the variable is only available inside that loop.",
                color: "hsl(187,100%,38%)",
                bg: "hsl(187,60%,96%)",
              },
              {
                keyword: "const",
                scope: "Block scope",
                desc: "const is a variable that once it has been created, its value can never change.",
                color: "hsl(220,80%,50%)",
                bg: "hsl(220,80%,97%)",
              },
            ].map((item) => (
              <div
                key={item.keyword}
                className="rounded-xl border border-border p-5"
                style={{ borderLeftWidth: "4px", borderLeftColor: item.color }}
              >
                <div
                  className="inline-block font-mono font-bold text-lg mb-2 px-2 py-0.5 rounded"
                  style={{ background: item.bg, color: item.color }}
                >
                  {item.keyword}
                </div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  {item.scope}
                </p>
                <p className="text-sm text-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <CodeBlock
            code={`var x = 5.6;    // global / function scoped
let y = 6.7;    // block scoped
const z = 7.8;  // block scoped, immutable`}
            language="js"
          />
        </section>

        {/* Array Methods */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Array Methods
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            There are many JavaScript array methods. One of the most useful in React is the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">.map()</code> array method.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            The <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">.map()</code> method
            allows you to run a function on each item in the array, returning a new array as the result.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            In React, <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">map()</code> can
            be used to generate lists.
          </p>

          <TryItBox
            title="Example"
            description="Generate a list of items from an array:"
            code={`import React from 'react';
import ReactDOM from 'react-dom/client';

const myArray = ['apple', 'banana', 'orange'];

const myList = myArray.map((item) => <p>{item}</p>)

ReactDOM.createRoot(document.getElementById('root')).render(myList);`}
          />
        </section>

        {/* Destructuring */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Destructuring
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            To illustrate destructuring, we'll make a sandwich. Do you take everything out of the
            fridge to make your sandwich? No, you only take out the items you would like to use on
            your sandwich.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Destructuring is exactly the same. We may have an array or object that we are working
            with, but we only need some of the items contained in these.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-6">
            Destructuring makes it easy to extract only what is needed.
          </p>

          <h3 className="text-lg font-semibold text-foreground mb-4">Destructuring Arrays</h3>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Here is the old way of assigning array items to a variable:
          </p>

          <CodeBlock
            code={`// Before
const vehicles = ['mustang', 'f-150', 'expedition'];

// old way
const car = vehicles[0];
const truck = vehicles[1];
const suv = vehicles[2];`}
            language="js"
          />

          <p className="text-base text-foreground leading-relaxed mt-6 mb-4">
            Here is the new way of assigning array items to a variable:
          </p>

          <TryItBox
            title="With Destructuring"
            code={`const vehicles = ['mustang', 'f-150', 'expedition'];

const [car, truck, suv] = vehicles;`}
          />

          <h3 className="text-lg font-semibold text-foreground mt-8 mb-4">Destructuring Objects</h3>
          <p className="text-base text-foreground leading-relaxed mb-4">
            Here is the old way of using an object inside a function:
          </p>

          <CodeBlock
            code={`const vehicleOne = {
  brand: 'Ford',
  model: 'Mustang',
  type: 'car',
  year: 2021,
  color: 'red'
}

// old way
function myVehicle(vehicle) {
  const message = 'My ' + vehicle.type + ' is a ' + vehicle.color + ' '
    + vehicle.brand + ' ' + vehicle.model + '.';
}`}
            language="js"
          />

          <p className="text-base text-foreground leading-relaxed mt-6 mb-4">
            Here is the new way of using an object inside a function:
          </p>

          <TryItBox
            title="With Destructuring"
            code={`const vehicleOne = {
  brand: 'Ford',
  model: 'Mustang',
  type: 'car',
  year: 2021,
  color: 'red'
}

function myVehicle({ type, color, brand, model }) {
  const message = 'My ' + type + ' is a ' + color + ' ' + brand + ' ' + model + '.';
}`}
          />
        </section>

        {/* Spread Operator */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Spread Operator
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The JavaScript spread operator (<code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">...</code>) allows
            us to quickly copy all or part of an existing array or object into another array or object.
          </p>

          <TryItBox
            title="Example"
            code={`const numbersOne = [1, 2, 3];
const numbersTwo = [4, 5, 6];
const numbersCombined = [...numbersOne, ...numbersTwo];`}
          />

          <p className="text-base text-foreground leading-relaxed mt-6 mb-4">
            The spread operator is often used in combination with destructuring.
          </p>

          <TryItBox
            title="Example"
            description="Assign the first and second items from numbers to variables and put the rest in an array:"
            code={`const numbers = [1, 2, 3, 4, 5, 6];
const [one, two, ...rest] = numbers;`}
          />

          <p className="text-base text-foreground leading-relaxed mt-6 mb-4">
            We can use the spread operator with objects too:
          </p>

          <TryItBox
            title="Example"
            code={`const myVehicle = {
  brand: 'Ford',
  model: 'Mustang',
  color: 'red'
}

const updateMyVehicle = {
  type: 'car',
  year: 2021,
  color: 'yellow'
}

const myUpdatedVehicle = {...myVehicle, ...updateMyVehicle}`}
          />

          <div className="bg-[hsl(40,100%,97%)] border border-[hsl(40,90%,80%)] rounded-xl p-5 mt-6">
            <p className="text-sm font-semibold text-[hsl(40,80%,40%)] mb-2">Note</p>
            <p className="text-sm text-[hsl(40,50%,35%)] leading-relaxed">
              The properties that didn't match were combined, but the property that did match,{" "}
              <strong>color</strong>, was overwritten by the last object that was passed,{" "}
              <strong>updateMyVehicle</strong>. The resulting color is now <strong>yellow</strong>.
            </p>
          </div>
        </section>

        {/* Modules */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Modules
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            JavaScript modules allow you to break up your code into separate files. This makes it
            easier to maintain the code-base. ES Modules rely on the{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">import</code> and{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">export</code> statements.
          </p>

          <h3 className="text-lg font-semibold text-foreground mt-6 mb-4">Export</h3>
          <p className="text-base text-foreground leading-relaxed mb-4">
            You can export a function or variable from any file. Let us create a file named{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">person.js</code>, and fill
            it with the things we want to export.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4">
            There are two types of exports: <strong>Named</strong> and <strong>Default</strong>.
          </p>

          <h4 className="text-base font-semibold text-foreground mb-3">Named Exports</h4>
          <p className="text-base text-foreground leading-relaxed mb-4">
            You can create named exports two ways. In-line individually, or all at once at the bottom.
          </p>

          <CodeBlock
            code={`// person.js
// In-line individually:
export const name = "Jesse"
export const age = 40

// All at once at the bottom:
const name = "Jesse"
const age = 40

export { name, age }`}
            language="js"
            filename="person.js"
          />

          <h4 className="text-base font-semibold text-foreground mt-6 mb-3">Default Exports</h4>

          <CodeBlock
            code={`// message.js
const message = () => {
  const name = "Jesse";
  const age = 40;
  return name + ' is ' + age + 'years old.';
};

export default message;`}
            language="js"
            filename="message.js"
          />

          <h3 className="text-lg font-semibold text-foreground mt-8 mb-4">Import</h3>
          <p className="text-base text-foreground leading-relaxed mb-4">
            You can import modules into a file in two ways, based on if they are named exports or
            default exports.
          </p>

          <TryItBox
            title="Import named exports"
            code={`import { name, age } from "./person.js";`}
          />

          <TryItBox
            title="Import default exports"
            code={`import message from "./message.js";`}
          />
        </section>

        {/* Ternary Operator */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-5 pb-3 border-b border-border">
            Ternary Operator
          </h2>
          <p className="text-base text-foreground leading-relaxed mb-4">
            The ternary operator is a simplified conditional operator like{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">if</code> /{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">else</code>.
          </p>

          <div className="bg-[hsl(210,20%,97%)] rounded-xl p-5 border border-border mb-6">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Syntax</p>
            <code className="text-sm font-mono text-foreground">
              condition ? &#x3C;expression if true&#x3E; : &#x3C;expression if false&#x3E;
            </code>
          </div>

          <p className="text-base text-foreground leading-relaxed mb-4">
            Here is an example using <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">if</code> /{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">else</code>:
          </p>

          <CodeBlock
            code={`// Before
if (authenticated) {
  renderApp();
} else {
  renderLogin();
}`}
            language="js"
          />

          <p className="text-base text-foreground leading-relaxed mt-6 mb-4">
            Here is the same example using a ternary operator:
          </p>

          <TryItBox
            title="Example"
            description="With ternary operator:"
            code={`authenticated ? renderApp() : renderLogin();`}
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
