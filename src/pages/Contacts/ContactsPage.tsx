import MainLayout from "~/layouts/MainLayout/MainLayout";

import phoneImageSrc from "~/assets/images/phone.png";

import Hero from "~/sections/Hero/Hero";
import ContactMethods from "./sections/ContactMethods/ContactMethods";

import Header from "~/components/common/Header/Header";

const ContactsPage = () => {
  return (
    <MainLayout className="contacts-page" header={<Header variant="red" />}>
      <title>PINA. | Контакты</title>
			
      <Hero
        title="Есть повод? Давайте обсудим"
        description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum quidem laboriosam architecto unde at excepturi provident! Quo, totam harum ad voluptates non a rem facilis dolor, laboriosam earum consectetur quas repudiandae voluptatum expedita ea?"
        imageSrc={phoneImageSrc}
        variant="red"
      />
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Autem libero
      ratione dicta deleniti ipsam veniam esse qui quo maiores sed dolorem
      minima, temporibus iste nesciunt aut ad nihil architecto earum voluptatum
      praesentium ducimus illum modi delectus illo. Distinctio, enim ex!
      <ContactMethods />
    </MainLayout>
  );
};

export default ContactsPage;
