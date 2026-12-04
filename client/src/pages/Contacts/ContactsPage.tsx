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
        description="Расскажите, что планируете, а мы поможем с барной частью. Обсудим дату, площадку и ваши пожелания к напиткам."
        imageSrc={phoneImageSrc}
        variant="red"
      />

      <ContactMethods />
    </MainLayout>
  );
};

export default ContactsPage;
