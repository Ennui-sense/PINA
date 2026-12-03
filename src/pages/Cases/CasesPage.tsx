import MainLayout from "~/layouts/MainLayout/MainLayout";

import Header from "~/components/common/Header/Header";

import Hero from "~/sections/Hero/Hero";

import manHandImageSrc from "~/assets/images/man-hand.png";

const CasesPage = () => {
  return (
    <MainLayout className="cases-page" header={<Header variant="yellow" />}>
      <title>PINA. | Кейсы</title>
      <Hero
        title="У каждого события свой вкус"
        description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum quidem laboriosam architecto unde at excepturi provident! Quo, totam harum ad voluptates non a rem facilis dolor, laboriosam earum consectetur quas repudiandae voluptatum expedita ea?"
        imageSrc={manHandImageSrc}
        variant="yellow"
      />
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Autem libero
      ratione dicta deleniti ipsam veniam esse qui quo maiores sed dolorem
      minima, temporibus iste nesciunt aut ad nihil architecto earum voluptatum
      praesentium ducimus illum modi delectus illo. Distinctio, enim ex!
    </MainLayout>
  );
};

export default CasesPage;
