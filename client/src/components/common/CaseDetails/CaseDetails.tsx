import "./CaseDetails.scss";

import type { Case } from "~/data/cases";

import { useState } from "react";

interface CaseDetailsProps {
  data: Case;
}

const CaseDetails = ({ data }: CaseDetailsProps) => {
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  return (
    <div
      className="case-details"
    >
      <div className="case-details__header">
        <p className="case-details__date">{data.date}</p>
        <h3 className="case-details__title">{data.title}</h3>
      </div>

      <div className="case-details__body">
        <div className="case-details__gallery">
          <div className="case-details__images">
            {data.imagesSrc.map((imageSrc, index) => (
              <button
                type="button"
                className="case-details__thumbnail"
                key={imageSrc}
                aria-label={`Показать фото ${index + 1}`}
                aria-pressed={index === activeImageIndex}
                onClick={() => setActiveImageIndex(index)}
              >
                <img
                  src={imageSrc}
                  alt=""
                  className="case-details__image"
                  width={128}
                  height={128}
                  loading="lazy"
                />
              </button>
            ))}
          </div>

          <img
            src={data.imagesSrc[activeImageIndex]}
            alt={`${data.title} - фото ${activeImageIndex + 1}`}
            className="case-details__main-image"
            width={512}
            height={512}
            loading="lazy"
          />
        </div>

        <dl className="case-details__info">
          {Object.entries(data.details).map(([key, { label, value }]) => (
            <div className="case-details__item" key={key}>
              <dt className="case-details__label h3">{label}</dt>
              <dd className="case-details__value">
                {key === "guestsCount" ? `${value} чел.` : value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default CaseDetails;
