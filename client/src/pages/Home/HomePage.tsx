import MainLayout from "~/layouts/MainLayout/MainLayout";

import HomeHero from "./sections/HomeHero/HomeHero";
import AboutBar from "./sections/AboutBar/AboutBar";
import CasesPreview from "./sections/CasesPreview/CasesPreview";
import Faq from "./sections/Faq/Faq";
import PriceComposition from "./sections/PriceComposition/PriceComposition";

import HomeHeader from "./components/HomeHeader/HomeHeader";

import Request from "~/sections/Request/Request";
import Cta from "~/sections/Cta/Cta";

const HomePage = () => {
  return (
    <MainLayout className="home-page" header={<HomeHeader />}>
      <title>PINA. | Главная</title>

      <HomeHero />
      <AboutBar />
      <CasesPreview />
      <Faq />
      <PriceComposition />
      <Cta />
      <Request />
    </MainLayout>
  );
};

export default HomePage;
