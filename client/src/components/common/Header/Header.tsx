import "./Header.scss";

import Navigation from "../Navigation/Navigation";
import BurgerButton from "~/components/ui/BurgerButton/BurgerButton";

import Logo from "~/components/common/Logo/Logo";
import MobileMenu from "~/components/common/MobileMenu/MobileMenu";

import { useMediaQuery } from "~/hooks/useMediaQuery";
import { useRef } from "react";
import clsx from "clsx";

interface HeaderProps {
  variant: "red" | "yellow" | "green" | "default";
  withPositionAbsolute?: boolean;
}

const Header = ({ variant, withPositionAbsolute = false }: HeaderProps) => {
  const isMobile = useMediaQuery("mobile");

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
    <header
      className={clsx("header", variant !== "default" && `header--${variant}`)}
      style={{ position: withPositionAbsolute ? "absolute" : "static" }}
    >
      <div className="header__inner container">
        <Logo
          className="header__logo"
          direction={isMobile ? "column" : "row"}
          theme={variant === "red" ? "light" : "dark"}
        />

        {!isMobile ? (
          <Navigation className="header__menu" direction="column" />
        ) : (
          <BurgerButton
            className="header__burger-button"
            onClick={handleOpen}
          />
        )}
      </div>

      <MobileMenu
        className="header__modal"
        onClose={handleClose}
        ref={dialogRef}
      />
    </header>
  );
};

export default Header;
