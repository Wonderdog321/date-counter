import { useState } from "react";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      <Counter />
    </div>
  );
}

function Counter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(1);
  const date = new Date("June 21 2027");
  date.setDate(date.getDate() + count);
  return (
    <div>
      <div>
        <button onClick={() => setStep((curStep) => curStep - 1)}>-</button>
        <span>Step: {step}</span>
        <button onClick={() => setStep((curStep) => curStep + 1)}>+</button>
      </div>
      <div>
        <button onClick={() => setCount((curCount) => curCount - step)}>
          -
        </button>
        <span>Count: {count}</span>
        <button onClick={() => setCount((curCount) => curCount + step)}>
          +
        </button>
      </div>
      <p>
        <span>
          {count === 0
            ? "Today is "
            : count > 0
            ? `${count} days from today is `
            : `${Math.abs(count)} days ago was `}
        </span>
        <span>{date.toDateString()}</span>
      </p>
    </div>
  );
}
