import "./Footer.scss";

import Logo from "../Logo/Logo";
import Navigation from "../Navigation/Navigation";
import SocialLinks from "../SocialLinks/SocialLinks";

import bottlesImageSrc from "~/assets/images/bottles.png";
import glassImageSrc from "~/assets/images/glass.png";

import { useMediaQuery } from "~/hooks/useMediaQuery";

const Footer = () => {
  const isMobile = useMediaQuery("mobile");
  const isMobileSmall = useMediaQuery("mobile-s");

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__top">
          <Logo direction="column" theme="light" />
          <Navigation
            className="footer__navigation"
            direction={!isMobile ? "row" : "column"}
          />

          {isMobileSmall && <SocialLinks className="footer__socials" />}

          <img
            src={bottlesImageSrc}
            alt=""
            className="footer__image footer__image--bottles"
            width={377}
            height={252}
            loading="lazy"
          />
          {!isMobileSmall && (
            <img
              src={glassImageSrc}
              alt=""
              className="footer__image footer__image--glass"
              width={150}
              height={150}
              loading="lazy"
            />
          )}
        </div>

        <div className="footer__bottom">
          <p className="footer__text">Авторский выездной бар · Пермь</p>

          <div className="footer__info">
            {!isMobileSmall && <SocialLinks className="footer__socials" />}

            <small className="footer__copyright">
              © {new Date().getFullYear()}
            </small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
