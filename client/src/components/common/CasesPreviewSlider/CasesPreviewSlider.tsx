import "./CasesPreviewSlider.scss";

import "swiper/css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import CaseCard from "~/components/common/CaseCard/CaseCard";

import type { Case } from "~/data/cases";

interface CasesPreviewSliderProps {
  cases: Case[];
}

const CasesPreviewSlider = ({ cases }: CasesPreviewSliderProps) => (
  <div className="cases-preview-slider">
    <Swiper
      modules={[Pagination]}
      slidesPerView={1.15}
      className="cases-preview-slider__swiper"
      spaceBetween={8}
      centeredSlides
      pagination={{
        el: ".cases-preview-slider__pagination",
        type: "bullets",
        clickable: true,
        bulletClass: "cases-preview-slider__pagination-button",
        bulletActiveClass: "cases-preview-slider__pagination-button--active",
        renderBullet: (index, className) =>
          `<button class="${className}" type="button" aria-label="Перейти к слайду ${index + 1}"></button>`,
      }}
    >
      {cases.map((caseData) => (
        <SwiperSlide className="cases-preview-slider__slide" key={caseData.id}>
          <CaseCard data={caseData} isPreviewCard/>
        </SwiperSlide>
      ))}
    </Swiper>

    <div className="cases-preview-slider__pagination"></div>
  </div>
);

export default CasesPreviewSlider;
