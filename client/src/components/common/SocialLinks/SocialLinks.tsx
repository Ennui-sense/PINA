import "./SocialLinks.scss";

import clsx from "clsx";

import { SOCIAL_LINKS } from "~/data/contacts";

interface SocialLinksProps {
  className?: string;
}

const SocialLinks = ({ className }: SocialLinksProps) => {
  return (
    <div className={clsx("social-links", className)}>
      {SOCIAL_LINKS.map(({ Icon, id, href, label }) => (
        <a
          href={href}
          className="social-links__link"
          key={id}
          aria-label={label}
        >
          <Icon aria-hidden="true" focusable="false" />
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
