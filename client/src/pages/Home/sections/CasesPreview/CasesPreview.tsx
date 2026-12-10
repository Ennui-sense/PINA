import "./CasesPreview.scss";

import Section from "~/components/ui/Section/Section";
import Link from "~/components/ui/Link/Link";

import CaseCard from "~/components/common/CaseCard/CaseCard";
import CasesPreviewSlider from "~/components/common/CasesPreviewSlider/CasesPreviewSlider";

import { useMediaQuery } from "~/hooks/useMediaQuery";

import type { Case } from "~/data/cases";

interface CasesPreviewProps {
  cases: Case[];
}

const CasesPreview = ({ cases }: CasesPreviewProps) => {
  const isMobile = useMediaQuery("mobile");

  return (
    <Section
      sectionClassName="cases-preview"
      title="Наши работы"
      slogan="За барной стойкой"
      description="Выездная подача и авторские коктейли из портфолио PINA."
    >
      <div className="cases-preview__inner">
        {isMobile ? (
          <CasesPreviewSlider cases={cases} />
        ) : (
          <ul className="cases-preview__list">
            {cases.map((caseData) => (
              <li className="cases-preview__item" key={caseData.id}>
                <CaseCard data={caseData} isPreviewCard />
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
