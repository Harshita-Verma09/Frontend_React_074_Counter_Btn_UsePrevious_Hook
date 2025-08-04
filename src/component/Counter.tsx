import React, { useRef, useEffect, useState } from "react";

// usePrevious Hook
function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T>();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}

export default function Counter() {
  const [count, setCount] = useState<number>(0);
  const prevCount = usePrevious(count);

  
  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: "#020229ff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "#bd0b72ff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
          color: "#ffffffff",
          textAlign: "center",
          minWidth: "300px",
        }}
      >
        <h1 style={{ marginBottom: "10px", color: "#ffffffff" }}>Counter: {count}</h1>
        <h3 style={{ marginBottom: "20px", color: "#ffffffff" }}>
          Previous: {prevCount !== undefined ? prevCount : "0"}
        </h3>

        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          <button style={buttonStyle} onClick={() => setCount((prev) => prev + 1)}>
            Increment
          </button>
          <button style={buttonStyle} onClick={() => setCount((prev) => prev - 1)}>
            Decrement
          </button>
          <button style={buttonStyle} onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

const buttonStyle: React.CSSProperties = {
  backgroundColor: "#005ed2ff",
  color: "#ffffff",
  border: "none",
  padding: "16px 19px",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "18px",
  transition: "all 0.3s",
};

