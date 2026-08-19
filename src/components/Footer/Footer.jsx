import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FaMapMarkerAlt } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  const { i18n } = useTranslation();
  const currentYear = new Date().getFullYear();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date) => {
    const lang = i18n.language === "ru" ? "ru-RU" : "en-US";

    return date.toLocaleString(lang, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: lang === "en-US",
      timeZone: "Europe/Moscow",
    });
  };

  const formatDate = (date) => {
    const lang = i18n.language === "ru" ? "ru-RU" : "en-US";

    return date.toLocaleString(lang, {
      month: "short",
      day: "numeric",
      timeZone: "Europe/Moscow",
    });
  };

  return (
    <footer id="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-left">
            <p className="footer-copy">
              &copy; {currentYear} Sulakova Sentyabrina
            </p>
            <p className="footer-tagline">Professional bug maker</p>
          </div>

          <div className="footer-right">
            <p className="footer-location">
              <FaMapMarkerAlt className="location-icon" />
              Saint Petersburg, Russia
            </p>

            <p className="footer-datetime">
              {formatDate(time)} • {formatDateTime(time)}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;