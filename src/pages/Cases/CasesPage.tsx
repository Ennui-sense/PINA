import MainLayout from "~/layouts/MainLayout/MainLayout";

import Header from "~/components/common/Header/Header";

import Hero from "~/sections/Hero/Hero";

import Cases from "./sections/Cases/Cases";

import manHandImageSrc from "~/assets/images/man-hand.png";

const CasesPage = () => {
  return (
    <MainLayout className="cases-page" header={<Header variant="yellow" />}>
      <title>PINA. | Кейсы</title>
      <Hero
        title="У каждого события свой вкус"
        description="Собираем бар под ваш повод — от коктейльной карты до подачи. Посмотрите, как наши идеи оживают на праздниках."
        imageSrc={manHandImageSrc}
        variant="yellow"
      />
      <Cases />
    </MainLayout>
  );
};

export default CasesPage;
