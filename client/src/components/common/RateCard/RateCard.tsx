import "./RateCard.scss";

interface RateCardProps {
  imageSrc: string;
  title: string;
  price: number;
  onClick: () => void;
}

const RateCard = ({ imageSrc, title, price, onClick }: RateCardProps) => {
  return (
    <button className="rate-card" onClick={onClick}>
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
