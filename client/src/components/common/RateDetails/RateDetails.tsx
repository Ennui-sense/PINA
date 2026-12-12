import "./RateDetails.scss";

import clsx from "clsx";

import { useMediaQuery } from "~/hooks/useMediaQuery";

interface RateDetailsProps {
  title: string;
  price: number;
  inclusions: string[];
  className: string;
}

const RateDetails = ({
  title,
  price,
  inclusions,
  className,
}: RateDetailsProps) => {
  const isMobile = useMediaQuery("mobile");

  return (
    <div className={clsx("rate-details", className)}>
      {!isMobile && (
        <div className="rate-details__header">
          <p className="rate-details__title h3">{title}</p>
          <p className="rate-details__price h3">
            от {price.toLocaleString("ru-Ru")}₽
          </p>
        </div>
      )}

      <ul className="rate-details__list">
        {inclusions.map((inclusion) => (
          <li className="rate-details__item" key={inclusion}>
            {inclusion}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RateDetails;
