'use client';

import { useState } from 'react';

// A reusable counter.
// Props:
//   step  - how much to add on each click (e.g. 1 or 2)
//   color - background color of the button
//   label - optional heading text
export default function Counter({ step = 1, color = 'steelblue', label }) {
  const [count, setCount] = useState(0);

  function handleClick() {
    const next = count + step;
    // Reset to 0 whenever the value goes past 10
    setCount(next > 10 ? 0 : next);
  }

  return (
    <div className="counter">
      {label && <h2>{label}</h2>}
      <p className="count">Count: {count}</p>
      <button
        onClick={handleClick}
        style={{ backgroundColor: color, color: 'white' }}
      >
        Add {step}
      </button>
    </div>
  );
}
