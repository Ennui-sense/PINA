import "./MobileMenu.scss";

import clsx from "clsx";

import type { RefObject } from "react";

import CrossButton from "~/components/ui/CrossButton/CrossButton";
import Navigation from "../Navigation/Navigation";
import SocialLinks from "../SocialLinks/SocialLinks";

interface MobileMenuProps {
  className?: string;
  onClose: () => void;
  ref: RefObject<HTMLDialogElement | null>;
}

const MobileMenu = ({ className, onClose, ref }: MobileMenuProps) => {
  return (
    <dialog
      id="mobile-menu-dialog"
      aria-labelledby="mobile-menu-title"
      className={clsx("mobile-menu", className)}
      ref={ref}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="mobile-menu__inner">
        <h2
          id="mobile-menu-title"
          className="mobile-menu__title visually-hidden"
          tabIndex={-1}
          autoFocus
        >
          Меню сайта
        </h2>
        <Navigation direction="column" className="mobile-menu__menu" />

        <div className="mobile-menu__footer">
          <SocialLinks className="mobile-menu__socials" />
          <p className="mobile-menu__text">Авторский выездной бар</p>
        </div>
      </div>

      <CrossButton
        className="mobile-menu__close-button"
        onClick={onClose}
        position={{ top: 40, right: 25 }}
      />
    </dialog>
  );
};

export default MobileMenu;
