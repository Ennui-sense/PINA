import "./Cta.scss";

import Section from "~/components/ui/Section/Section";

import womanImageSrc from "~/assets/images/woman.png";

const Cta = () => {
  return (
    <Section
      variant="yellow"
      sectionClassName="cta"
      title="Ваше событие в PINA."
      slogan="За ваш повод!"
      description="Бар целиком — под ваше мероприятие. Корпоративы, дни рождения, свадьбы, закрытые вечеринки"
      direction="row"
      link={{ href: "#section--request", label: "Заказать" }}
    >
      <div className="cta__inner">
        <img
          src={womanImageSrc}
          alt="Нарисованная женщина сидит и пьет коктейль"
          className="cta__image"
          width={750}
          height={540}
          loading="lazy"
        />
      </div>
    </Section>
  );
};

export default Cta;
