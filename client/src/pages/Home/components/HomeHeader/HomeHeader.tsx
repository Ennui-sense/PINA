import "./HomeHeader.scss";

import Navigation from "~/components/common/Navigation/Navigation";
import Logo from "~/components/common/Logo/Logo";
import MobileMenu from "~/components/common/MobileMenu/MobileMenu";

import BurgerButton from "~/components/ui/BurgerButton/BurgerButton";

import { useMediaQuery } from "~/hooks/useMediaQuery";
import { useRef } from "react";

const HomeHeader = () => {
  const isDesktop = useMediaQuery("desktop");
  const isMobileSmall = useMediaQuery("mobile-s");

  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleOpen = () => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const handleClose = () => {
    dialogRef.current?.close();
  };

  return (
    <header className="home-header">
      <div className="home-header__inner container">
        {!isMobileSmall ? (
          <Navigation
            className="home-header__menu"
            direction={isDesktop ? "row" : "column"}
          />
        ) : (
          <>
            <Logo className="home-header__logo" direction="column" />
            <BurgerButton
              className="home-header__burger-button"
              onClick={handleOpen}
            />
          </>
        )}
      </div>

      <MobileMenu
        className="home-header__modal"
        onClose={handleClose}
        ref={dialogRef}
      />
    </header>
  );
};

export default HomeHeader;
