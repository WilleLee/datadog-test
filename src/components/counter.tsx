"use client";

import { type ReactNode, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

export default function Counter() {
  return (
    <div>
      <h2>Counter</h2>
      <ErrorBoundary fallback={<div>Something went wrong.</div>}>
        <Controller>
          {({ count, increment, submit }) => (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit(count);
              }}
            >
              <div>
                <p>Count: {count}</p>
                <button type="button" onClick={increment}>
                  Increment
                </button>
                <button type="submit">Submit</button>
              </div>
            </form>
          )}
        </Controller>
      </ErrorBoundary>
    </div>
  );
}

function Controller({
  children,
}: {
  children: (args: {
    count: number;
    increment: () => void;
    submit: (val: number) => void;
  }) => ReactNode;
}) {
  const [count, setCount] = useState(0);
  const increment = () => setCount((c) => c + 1);
  const submit = (val: number) => {
    if (val > 5) {
      throw new Error("Count too high!");
    }
    console.log("Submitted value:", val);
  };

  return children({ count, increment, submit });
}
