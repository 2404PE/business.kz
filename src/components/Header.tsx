import { Moon, Sun } from "lucide-react";
import { Link, NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import { useSettings } from "../context/SettingsContext";
import { LANGUAGES } from "../i18n/messages";

const LANGUAGE_NAMES = { ru: "Русский", kk: "Қазақша" };

export function Header() {
  const { t, theme, toggleTheme, language, setLanguage } = useSettings();
  const { user, logout } = useAuth();
  const { ids } = useFavorites();

  return (
    <header className="header">
      <div className="container header__row">
        <Link to="/" className="header__logo">
          business.kz
        </Link>
        <nav className="nav" aria-label={t("mainNav")}>
          <ul>
            <li><NavLink to="/" end>{t("navHome")}</NavLink></li>
            <li><NavLink to="/listings">{t("navListings")}</NavLink></li>
            <li>
              <NavLink to="/favorites">
                {t("navFavorites")}
                {ids.length > 0 && <span className="nav__count">{ids.length}</span>}
              </NavLink>
            </li>
            <li><NavLink to="/sell">{t("navSell")}</NavLink></li>
            <li><NavLink to="/about">{t("navAbout")}</NavLink></li>
            {user ? (
              <li>
                <button type="button" className="button button--secondary" onClick={logout}>
                  {user.name} · {t("logout")}
                </button>
              </li>
            ) : (
              <>
                <li><NavLink to="/login">{t("navLogin")}</NavLink></li>
                <li><NavLink to="/register">{t("navRegister")}</NavLink></li>
              </>
            )}
          </ul>
        </nav>
        <div className="header__settings">
          <select
            aria-label={t("language")}
            value={language}
            onChange={(event) => setLanguage(event.target.value === "kk" ? "kk" : "ru")}
          >
            {LANGUAGES.map((code) => (
              <option key={code} value={code} lang={code}>
                {LANGUAGE_NAMES[code]}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={t(theme === "dark" ? "themeLight" : "themeDark")}
          >
            {theme === "dark" ? <Sun aria-hidden /> : <Moon aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}
