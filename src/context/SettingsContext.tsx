import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { LANGUAGES, translate, type Language, type MessageKey } from "../i18n/messages";

type Theme = "light" | "dark";

interface Settings {
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: MessageKey, vars?: Record<string, string | number>) => string;
}

const SettingsContext = createContext<Settings | null>(null);

function preferredTheme(): Theme {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [storedTheme, setTheme] = useLocalStorage<Theme>("theme", preferredTheme());
  const [storedLanguage, setLanguage] = useLocalStorage<Language>("language", "ru");
  // The stored values can be edited by hand, so they are narrowed before use.
  const theme = storedTheme === "dark" ? "dark" : "light";
  const language = LANGUAGES.includes(storedLanguage) ? storedLanguage : "ru";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleTheme = useCallback(
    () => setTheme((current) => (current === "dark" ? "light" : "dark")),
    [setTheme],
  );

  const value = useMemo<Settings>(
    () => ({
      theme,
      toggleTheme,
      language,
      setLanguage,
      t: (key, vars) => translate(language, key, vars),
    }),
    [theme, toggleTheme, language, setLanguage],
  );

  return <SettingsContext value={value}>{children}</SettingsContext>;
}

export function useSettings(): Settings {
  const settings = useContext(SettingsContext);
  if (!settings) throw new Error("useSettings must be used inside SettingsProvider");
  return settings;
}
