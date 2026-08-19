import { useTranslation } from "react-i18next";
import { FaEnvelope } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  const { t, i18n } = useTranslation();

  const getEmailSubject = () => {
    return i18n.language === "ru"
      ? "Вопрос по сотрудничеству"
      : "Collaboration inquiry";
  };

  const getGmailLink = () => {
    const subject = getEmailSubject();
    const email = "sentyabrinasulakova@gmail.com";

    return `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}`;
  };

  const getYandexLink = () => {
    const subject = getEmailSubject();
    const email = "sulakova.sentyabrina@yandex.ru";

    return `https://mail.yandex.ru/compose?to=${email}&subject=${encodeURIComponent(subject)}`;
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-header">
          <p id="num3">03</p>
          <h2>{t("contact.title")}</h2>
        </div>

        <div className="contact-content">
          <p className="contact-text">{t("contact.text")}</p>

          <div className="contact-links">
            <a
              href={getGmailLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <FaEnvelope />
              Gmail
            </a>

            <a
              href={getYandexLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <FaEnvelope />
              Yandex
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;