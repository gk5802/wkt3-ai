"use client";
import { useState } from "react";

const themes = [
  "theme1",
  "theme2",
  "theme3",
  "theme4",
  "theme5",
  "theme6",
  "theme7",
  "theme8",
  "theme9",
  "theme10",
];

export default function Navbar() {
  const [theme, setTheme] = useState("theme1");

  return (
    <nav className={`bg-${theme} text-white p-4 flex justify-between`}>
      <h1 className="text-xl font-bold">WKT3</h1>
      <div className="flex gap-2">
        {themes.map((t) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            className={`w-6 h-6 rounded-full bg-${t}`}
          />
        ))}
      </div>
    </nav>
  );
}
