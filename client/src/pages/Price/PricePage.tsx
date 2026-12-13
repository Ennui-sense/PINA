import MainLayout from "~/layouts/MainLayout/MainLayout";

import Hero from "~/sections/Hero/Hero";
import Cta from "~/sections/Cta/Cta";
import Request from "~/sections/Request/Request";

import Rates from "./sections/Rates/Rates";

import Header from "~/components/common/Header/Header";

import moneyImageSrc from "~/assets/images/money.png";

import { useLoaderData } from "react-router";
import { ratesLoader } from "./price.loader";

const PricePage = () => {
  const { rates } = useLoaderData<typeof ratesLoader>();

  return (
    <MainLayout className="price-page" header={<Header variant="green" />}>
      <title>PINA. | Тарифы</title>

      <Hero
        title="Выберите свой формат"
        description="Камерный вечер или большой праздник — найдём подходящий формат бара. Рассказываем, что входит в работу и от чего зависит стоимость."
        imageSrc={moneyImageSrc}
        variant="green"
      />

      {rates?.length ? (
        <Rates rates={rates} />
      ) : (
        <p className="container">
          Тарифы временно недоступны. Оставьте заявку, и мы рассчитаем стоимость.
        </p>
      )}
      <Cta />
      <Request />
    </MainLayout>
  );
};

export default PricePage;
