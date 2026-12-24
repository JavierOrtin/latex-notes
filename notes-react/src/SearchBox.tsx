import { useEffect, useState } from "react";
import DarkIcon from "./assets/icons/dark-theme.svg?react";
import LightIcon from "./assets/icons/light-theme.svg?react";
import { getAppTheme, setAppTheme, toggleAppTheme } from "./appTheme";

function SearchBoxIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="10.8"
        cy="10.8"
        r="6.8"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m16 16 4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ThemeToggleButton() {
  const [theme, setTheme] = useState(getAppTheme);
  const darkTheme = theme === "dark";

  useEffect(() => {
    setAppTheme(theme);
  }, [theme]);
  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(toggleAppTheme())}
      aria-label={darkTheme ? "Activar tema claro" : "Activar tema oscuro"}
      title={darkTheme ? "Activar tema claro" : "Activar tema oscuro"}
    >
      {darkTheme ? <LightIcon /> : <DarkIcon />}
    </button>
  );
}

type SearchBoxProps = {
  query: string;
  setQuery: (query: string) => void;
};

export default function SearchBox({ query, setQuery }: SearchBoxProps) {
  return (
    <div className="search-row">
      <div className="search-block">
        <label htmlFor="search">Buscar asignatura</label>
        <div className="search-box">
          <SearchBoxIcon />
          <input
            id="search"
            type="search"
            placeholder="Buscar asignatura..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>
      <ThemeToggleButton />
    </div>
  );
}
