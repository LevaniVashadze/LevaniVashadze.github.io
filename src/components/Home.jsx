import { Element, Link } from "react-scroll";
import { useTranslation } from "react-i18next";
import { focusSection, scrollProps } from "../motion";

import {
  FiMapPin,
  FiArrowDown,
  FiMail,
  FiCode,
  FiDatabase,
  FiCpu,
} from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const areas = [
  ["web", FiCode],
  ["data", FiDatabase],
  ["automation", FiCpu],
];

const Home = () => {
  const { t } = useTranslation();

  return (
    <Element name="Home">
      <section id="Home" className="hero">
        <div className="landscape" aria-hidden="true">
          <div className="peaks" />
        </div>
        <div className="sky-mist" aria-hidden="true" />
        <div className="hero-intro">
          <p className="hero-role">{t("role")}</p>
          <h1>
            Levani <span>Vashadze</span>
          </h1>

          <p className="intro-text">{t("intro")}</p>
          <div className="hero-actions">
            <Link
              to="Work"
              href="#Work"
              {...scrollProps}
              onClick={() => focusSection("Work")}
              className="button button--primary"
            >
              {t("viewProjects")} <FiArrowDown aria-hidden="true" />
            </Link>
            <Link
              to="Contact"
              href="#Contact"
              {...scrollProps}
              onClick={() => focusSection("Contact")}
              className="button button--secondary"
            >
              <FiMail aria-hidden="true" /> {t("getInTouch")}
            </Link>
          </div>
          <div className="socials">
            <span className="location">
              <FiMapPin aria-hidden="true" />
              {t("location")}
            </span>
            <a
              href="https://github.com/LevaniVashadze"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/levanivashadze/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a href="mailto:vashadzelevani11@gmail.com" aria-label={t("email")}>
              <FiMail />
            </a>
          </div>
        </div>
      </section>
      <section
        className="specialties shell"
        aria-labelledby="specialties-title"
      >
        <h2 id="specialties-title">{t("workOn")}</h2>
        <ul className="hero-areas">
          {areas.map(([area, Icon]) => (
            <li key={area}>
              <Icon aria-hidden="true" />
              <strong>{t(`area.${area}.title`)}</strong>
              <span>{t(`area.${area}.text`)}</span>
            </li>
          ))}
        </ul>
      </section>
    </Element>
  );
};

export default Home;
