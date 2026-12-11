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
    <button
      className={clsx("rate-card", isActive && "rate-card--active")}
      onClick={onClick}
      type="button"
    >
      <img
        src={imageSrc}
        alt=""
        className="rate-card__image"
        width={200}
        height={200}
        loading="lazy"
      />

      <div className="rate-card__body">
        <h3 className="rate-card__title">{title}</h3>
        <p className="rate-card__price">от {price.toLocaleString("ru-Ru")}₽</p>
      </div>
    </button>
  );
};

export default RateCard;
