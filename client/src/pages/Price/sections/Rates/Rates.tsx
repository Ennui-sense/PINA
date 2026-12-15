import "./Rates.scss";

import Section from "~/components/ui/Section/Section";

import type { Rate } from "~/data/rates";

import RateCard from "~/components/common/RateCard/RateCard";
import RateDetails from "~/components/common/RateDetails/RateDetails";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import { useMediaQuery } from "~/hooks/useMediaQuery";

interface RatesProps {
  rates: Rate[];
}

const Rates = ({ rates }: RatesProps) => {
  const [activeRate, setActiveRate] = useState<Rate>(rates[0]);

  const isTablet = useMediaQuery("tablet");
  const reduceMotion = useReducedMotion();

  const details = (
    <RateDetails
      title={activeRate.title}
      price={activeRate.price}
      inclusions={activeRate.inclusions}
      className="rates__details"
    />
  );

  return (
    <Section
      title="Наши тарифы"
      slogan="Под любое событие"
      sectionClassName="rates"
      description="Все тарифы включают работу бара от 3 часов и от 60 коктейлей. Выберите уровень под ваш повод — мы обеспечим качество и атмосферу"
    >
      <MotionConfig
        transition={{
          type: "tween",
          duration: reduceMotion ? 0 : 0.3,
          ease: "easeInOut",
        }}
      >
        <div className="rates__inner">
          <div className="rates__cards">
            {rates.map((rate) => (
              <div className="rates__wrapper-card" key={rate.id}>
                <RateCard
                  onClick={() => setActiveRate(rate)}
                  imageSrc={rate.imageSrc}
                  title={rate.title}
                  price={rate.price}
                  isActive={rate.id === activeRate.id}
                />

                {isTablet && (
                  <AnimatePresence initial={false}>
                    {rate.id === activeRate.id && (
                      <motion.div
                        className="rates__panel"
                        initial={{ height: 0, opacity: 0, y: 12 }}
                        animate={{ height: "auto", opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -12 }}
                      >
                        {details}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {!isTablet && (
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={activeRate.id}
                className="rates__panel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
              >
                {details}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </MotionConfig>
    </Section>
  );
};

export default Rates;
