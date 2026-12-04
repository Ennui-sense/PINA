import "swiper/css";
import "./CasesPreviewSlider.scss";

import { Swiper, SwiperSlide } from "swiper/react";

import { Pagination } from "swiper/modules";

import { CASES } from "~/data/cases";

import CaseCard from "~/components/common/CaseCard/CaseCard";

const CasesPreviewSlider = () => (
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
      {CASES.map((caseData) => (
        <SwiperSlide className="cases-preview-slider__slide" key={caseData.id}>
          <CaseCard data={caseData} />
        </SwiperSlide>
      ))}
    </Swiper>

    <div className="cases-preview-slider__pagination"></div>
  </div>
);

export default CasesPreviewSlider;
