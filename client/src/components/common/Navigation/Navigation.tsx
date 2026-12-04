import "./Navigation.scss";

import clsx from "clsx";

import { NAVIGATION_ITEMS } from "~/data/navigation";

import { NavLink } from "react-router";

import ArrowRightIcon from "~/assets/icons/arrow-right.svg?react";

interface NavigationProps {
  className?: string;
  direction?: "row" | "column";
}

const Navigation = ({ className, direction = "column" }: NavigationProps) => {
  return (
    <nav className={clsx("navigation", className, `navigation--${direction}`)}>
      <ul className="navigation__list">
        {NAVIGATION_ITEMS.map(({ label, href }) => (
          <li className="navigation__item" key={href}>
            <NavLink to={href} className="navigation__link">
              {direction === "column" && <ArrowRightIcon />}
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
