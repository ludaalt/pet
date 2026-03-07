import "@testing-library/jest-dom";

if (typeof window !== "undefined") {
  console.error = (message) => {
    if (message.includes("hydration")) return;
  };
}
