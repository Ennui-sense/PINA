import clsx from "clsx";
import "./RateCard.scss";

interface RateCardProps {
  imageSrc: string;
  title: string;
  price: number;
  onClick: () => void;
  isActive: boolean;
}

const RateCard = ({
  imageSrc,
  title,
  price,
  onClick,
  isActive,
}: RateCardProps) => {
  return (
    <article className={clsx("rate-card", isActive && "rate-card--active")}>
      <img
        src={imageSrc}
        alt=""
        className="rate-card__image"
        width={200}
        height={200}
        loading="lazy"
      />

      <div className="rate-card__body">
        <h3 className="rate-card__title">
          <button
            type="button"
            className="rate-card__button"
            onClick={onClick}
            aria-current={isActive}
          >
            {title}
          </button>
        </h3>
        <p className="rate-card__price">от {price.toLocaleString("ru-Ru")}₽</p>
      </div>
    </article>
  );
};

export default RateCard;
