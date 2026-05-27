import { useCounter } from "../hooks/useCounter";

export const MyCounterApp = () => {
  const { counter, handleAdd, handleSubstract, handleReset } = useCounter(10);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        padding: "20px",
      }}
    >
      <h2>My Counter App</h2>
      <p>Counter: {counter}</p>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={handleAdd}>Increment</button>
        <button onClick={handleSubstract}>Decrement</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
};
