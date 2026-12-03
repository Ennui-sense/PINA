import MainLayout from "~/layouts/MainLayout/MainLayout";

import Hero from "~/sections/Hero/Hero";

import Header from "~/components/common/Header/Header";

import moneyImageSrc from "~/assets/images/money.png";

const PricePage = () => {
  return (
    <MainLayout className="price-page" header={<Header variant="green" />}>
      <title>PINA. | Прайс</title>
      <Hero
        title="Выберите свой формат"
        description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum quidem laboriosam architecto unde at excepturi provident! Quo, totam harum ad voluptates non a rem facilis dolor, laboriosam earum consectetur quas repudiandae voluptatum expedita ea?"
        imageSrc={moneyImageSrc}
        variant="green"
      />
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Autem libero
      ratione dicta deleniti ipsam veniam esse qui quo maiores sed dolorem
      minima, temporibus iste nesciunt aut ad nihil architecto earum voluptatum
      praesentium ducimus illum modi delectus illo. Distinctio, enim ex!
    </MainLayout>
  );
};

export default PricePage;
