import MainLayout from "~/layouts/MainLayout/MainLayout";

import Header from "~/components/common/Header/Header";

import Hero from "~/sections/Hero/Hero";

import Cases from "./sections/Cases/Cases";

import manHandImageSrc from "~/assets/images/man-hand.png";

import { useLoaderData } from "react-router";

import { casesLoader } from "./cases.loader";

const CasesPage = () => {
  const { cases } = useLoaderData<typeof casesLoader>();

  return (
    <MainLayout className="cases-page" header={<Header variant="yellow" />}>
      <title>PINA. | Кейсы</title>
      <Hero
        title="У каждого события свой вкус"
        description="Собираем бар под ваш повод — от коктейльной карты до подачи. Посмотрите, как наши идеи оживают на праздниках."
        imageSrc={manHandImageSrc}
        variant="yellow"
      />

      <Cases cases={cases} />
    </MainLayout>
  );
};

export default CasesPage;
