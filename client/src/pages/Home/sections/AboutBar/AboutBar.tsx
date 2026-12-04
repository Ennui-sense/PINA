import "./AboutBar.scss";

import Section from "~/components/ui/Section/Section";
import aboutBarImageSrc from "~/assets/images/about-bar.jpg";

const AboutBar = () => {
  return (
    <Section
      sectionClassName="about-bar"
      title="О выездном баре"
      slogan="Выездной бар — что это?"
      variant="red"
    >
      <div className="about-bar__inner">
        <div className="about-bar__decoration about-bar__decoration--1"></div>
        <p className="about-bar__text">
          Полноценный коктейльный бар, который приезжает на ваше мероприятие. Мы
          привозим всё необходимое, создаём авторские коктейли, удивляем
          необычными сочетаниями и превращаем приготовление напитков в часть
          атмосферы
        </p>

        <div className="about-bar__media">
          <div className="about-bar__decoration about-bar__decoration--2"></div>
          <img
            src={aboutBarImageSrc}
            alt="Изображение выездного бара"
            className="about-bar__image"
            width={763}
            height={524}
            loading="lazy"
          />
          <div className="about-bar__decoration about-bar__decoration--3"></div>
        </div>
      </div>
    </Section>
  );
};

export default AboutBar;
