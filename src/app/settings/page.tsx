"use client";

import { useTheme } from "../../shared/theme/useThemeStore";

export default function Settings() {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <button onClick={() => setTheme()}>Сменить тему</button>
      <p>{theme === "light" ? "Светлая тема" : "Темная тема"}</p>
    </>
  );
}
