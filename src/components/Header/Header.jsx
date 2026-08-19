import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaGithub } from "react-icons/fa";
import LanguageSwitcher from "./LanguageSwitcher";
import ExternalLink from "../../shared/ExternalLink";
import ThemeToggle from "../../ui/ThemeToggle/ThemeToggle";
import { PROFILE_LINKS, navigation } from "../../data";
import "./Header.css";

function Header() {
  const { t } = useTranslation();
  const [tooltip, setTooltip] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleClick = (item) => (e) => {
    if (item.disabled) {
      e.preventDefault();
      setTooltip(item.href);

      setTimeout(() => {
        setTooltip(null);
      }, 1500);

      return;
    }

    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header>
      <div className="container header-container">
        <a href="#hero" className="logo">
          sulakova %
        </a>

        <button
          className={`burger-btn ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className="header-nav">
          {navigation.map((item) => (
            <span key={item.href} className="nav-item-wrapper">
              <a
                href={item.href}
                className={item.disabled ? "nav-disabled" : ""}
                onClick={handleClick(item)}
              >
                {t(`nav.${item.label}`)}
              </a>

              {tooltip === item.href && (
                <span className="coming-soon-tooltip">
                  {t("header.soon")}
                </span>
              )}
            </span>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageSwitcher />

          <ExternalLink href={PROFILE_LINKS.github.href} ariaLabel="GitHub">
            <FaGithub />
          </ExternalLink>

          <ExternalLink
            href={PROFILE_LINKS.hh.href}
            ariaLabel="HH.ru"
            className="hh-icon"
          >
            HH
          </ExternalLink>
        </div>
      </div>

      <div className={`mobile-menu-overlay ${isMenuOpen ? "open" : ""}`}>
        <nav className="header-nav mobile-nav">
          {navigation.map((item) => (
            <span key={item.href} className="nav-item-wrapper">
              <a
                href={item.href}
                className={item.disabled ? "nav-disabled" : ""}
                onClick={handleClick(item)}
              >
                {t(`nav.${item.label}`)}
              </a>

              {tooltip === item.href && (
                <span className="coming-soon-tooltip">
                  {t("header.soon")}
                </span>
              )}
            </span>
          ))}
        </nav>

        <div className="header-actions mobile-actions">
          <LanguageSwitcher />

          <ExternalLink href={PROFILE_LINKS.github.href} ariaLabel="GitHub">
            <FaGithub />
          </ExternalLink>

          <ExternalLink
            href={PROFILE_LINKS.hh.href}
            ariaLabel="HH.ru"
            className="hh-icon"
          >
            HH
          </ExternalLink>
        </div>

        <ThemeToggle />
      </div>
    </header>
  );
}

export default Header;