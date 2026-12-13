import "./CaseCard.scss";

import clsx from "clsx";

import type { Case } from "~/data/cases";

interface CaseCardProps {
  data: Case;
  onClick?: () => void;
  isActive?: boolean;
  isPreview?: boolean;
}

const CaseCard = ({
  data,
  onClick,
  isActive,
  isPreview,
}: CaseCardProps) => {
  const { imageSrc, title, description, date } = data;

  return (
    <article
      className={clsx(
        "case-card",
        isActive && "case-card--active",
        isPreview && "case-card--preview",
      )}
    >
      <div className="case-card__inner">
        <div className="case-card__media">
          <img
            src={imageSrc}
            alt=""
            className="case-card__image"
            width={472}
            height={300}
            loading="lazy"
            decoding="async"
						crossOrigin="anonymous"
          />
        </div>

        <div className="case-card__body">
          <p className="case-card__date">{date}</p>
          <h3 className="case-card__title">
            {onClick ? (
              <button
                type="button"
                className="case-card__button"
                onClick={onClick}
                aria-expanded={isActive}
              >
                {title}
              </button>
            ) : (
              title
            )}
          </h3>
          <p className="case-card__description">{description}</p>
        </div>
      </div>
    </article>
  );
};

export default CaseCard;
