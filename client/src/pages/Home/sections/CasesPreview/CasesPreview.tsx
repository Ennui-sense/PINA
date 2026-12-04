import "./CasesPreview.scss";

import Section from "~/components/ui/Section/Section";
import Link from "~/components/ui/Link/Link";

import CaseCard from "~/components/common/CaseCard/CaseCard";
import CasesPreviewSlider from "~/components/common/CasesPreviewSlider/CasesPreviewSlider";

import { CASES } from "~/data/cases";

import { useMediaQuery } from "~/hooks/useMediaQuery";

const CasesPreview = () => {
  const isMobileSmall = useMediaQuery("mobile-s");

  return (
    <Section
      sectionClassName="cases-preview"
      title="Наши работы"
      slogan="За барной стойкой"
      description="Выездная подача и авторские коктейли из портфолио PINA."
    >
      <div className="cases-preview__inner">
        {isMobileSmall ? (
          <CasesPreviewSlider />
        ) : (
          <ul className="cases-preview__list">
            {CASES.map((caseData) => (
              <li className="cases-preview__item" key={caseData.id}>
                <CaseCard data={caseData} />
              </li>
            ))}
          </ul>
        )}

        <Link href="/cases" className="cases-preview__link">
          Смотреть больше
        </Link>
      </div>
    </Section>
  );
};

export default CasesPreview;
