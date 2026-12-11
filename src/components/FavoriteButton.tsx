import { Heart } from "lucide-react";
import { useSettings } from "../context/SettingsContext";

interface FavoriteButtonProps {
  id: number;
  title: string;
  isFavorite: boolean;
  onToggle: (id: number) => void;
}

export function FavoriteButton({ id, title, isFavorite, onToggle }: FavoriteButtonProps) {
  const { t } = useSettings();
  return (
    <button
      type="button"
      className="icon-button favorite"
      aria-label={t(isFavorite ? "favoriteRemove" : "favoriteAdd", { title })}
      onClick={() => onToggle(id)}
    >
      <Heart aria-hidden fill={isFavorite ? "currentColor" : "none"} />
    </button>
  );
}
