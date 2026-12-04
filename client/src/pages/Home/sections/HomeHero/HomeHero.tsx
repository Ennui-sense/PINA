import "./HomeHero.scss";

import Logo from "~/components/common/Logo/Logo";

import Link from "~/components/ui/Link/Link";

import manImageSrc from "~/assets/images/man.png";
import womanHandImageSrc from "~/assets/images/woman-hand.png";

import { useMediaQuery } from "~/hooks/useMediaQuery";

const HomeHero = () => {
  const isTablet = useMediaQuery("tablet");
  const isMobileSmall = useMediaQuery("mobile-s");

  return (
    <section className="home-hero">
      <h1 className="visually-hidden">PINA — авторский выездной бар в Перми</h1>
      <img
        src={manImageSrc}
        fetchPriority="high"
        alt="Рисованное изображение мужчины бармена"
        width={1230}
        height={1050}
        className="home-hero__image home-hero__image--man"
      />
      {!isTablet && (
        <img
          src={womanHandImageSrc}
          alt="Рисованное изображение руки с бокалом"
          width={270}
          height={330}
          className="home-hero__image home-hero__image--hand"
        />
      )}

      <div className="home-hero__inner container">
        {!isMobileSmall && (
          <Logo
            className="home-hero__logo"
            direction={isTablet ? "column" : "row"}
          />
        )}

        <Link className="home-hero__link" withArrow href="#section--request">
          Заказать
        </Link>
      </div>
    </section>
  );
};

export default HomeHero;
