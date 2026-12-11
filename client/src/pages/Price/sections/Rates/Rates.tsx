import "./Rates.scss";

import Section from "~/components/ui/Section/Section";

import type { Rate } from "~/data/rates";

import RateCard from "~/components/common/RateCard/RateCard";
import RateDetails from "~/components/common/RateDetails/RateDetails";

import { useState } from "react";
import { useMediaQuery } from "~/hooks/useMediaQuery";

interface RatesProps {
  rates: Rate[];
}

const Rates = ({ rates }: RatesProps) => {
  const [activeRate, setActiveRate] = useState<Rate>(rates[0]);

  const isTablet = useMediaQuery("tablet");

  const activeRateIndex = rates.findIndex((rate) => rate.id === activeRate.id);

  const handleClick = (rate: Rate) => {
    setActiveRate(rate);
  };

  return (
    <Section
      title="Наши тарифы"
      slogan="Под любое событие"
      sectionClassName="rates"
      description="Все тарифы включают работу бара от 3 часов и от 60 коктейлей. Выберите уровень под ваш повод — мы обеспечим качество и атмосферу"
    >
      <div className="rates__inner">
        <div className="rates__cards">
          {rates.map((rate, index) => (
            <div className="rates__wrapper-card" key={rate.id}>
              <RateCard
                onClick={() => handleClick(rate)}
                imageSrc={rate.imageSrc}
                title={rate.title}
                price={rate.price}
                isActive={rate.id === activeRate.id}
              />

              {isTablet && index === activeRateIndex && (
                <RateDetails
                  title={activeRate.title}
                  price={activeRate.price}
                  inclusions={activeRate.inclusions}
                  className="rates__details"
                />
              )}
            </div>
          ))}
        </div>

        {!isTablet && (
          <RateDetails
            title={activeRate.title}
            price={activeRate.price}
            inclusions={activeRate.inclusions}
            className="rates__details"
          />
        )}
      </div>
    </Section>
  );
};

export default Rates;
