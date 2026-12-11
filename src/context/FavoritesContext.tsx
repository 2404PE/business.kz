import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface Favorites {
  ids: number[];
  toggle: (id: number) => void;
}

const FavoritesContext = createContext<Favorites | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [stored, setIds] = useLocalStorage<number[]>("favorites", []);

  // Stable identity: memoised cards receive it as a prop.
  const toggle = useCallback(
    (id: number) =>
      setIds((current) => {
        const ids = Array.isArray(current) ? current : [];
        return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
      }),
    [setIds],
  );

  const value = useMemo(() => ({ ids: Array.isArray(stored) ? stored : [], toggle }), [stored, toggle]);
  return <FavoritesContext value={value}>{children}</FavoritesContext>;
}

export function useFavorites(): Favorites {
  const favorites = useContext(FavoritesContext);
  if (!favorites) throw new Error("useFavorites must be used inside FavoritesProvider");
  return favorites;
}
