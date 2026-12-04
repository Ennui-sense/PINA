import "./Cases.scss";

import Section from "~/components/ui/Section/Section";

import CaseDetails from "~/components/common/CaseDetails/CaseDetails";
import CaseCard from "~/components/common/CaseCard/CaseCard";

import { type Case } from "~/data/cases";

import { useState } from "react";

// import CasesPreviewSlider from "~/components/common/CasesPreviewSlider/CasesPreviewSlider";
import { useMediaQuery } from "~/hooks/useMediaQuery";

interface CasesProps {
  cases: Case[];
}

const Cases = ({ cases }: CasesProps) => {
  const isMobile = useMediaQuery("mobile");
  const isTablet = useMediaQuery("tablet");

  const [activeCaseId, setActiveCaseId] = useState<string | null>(
    () => cases[0]?.id ?? null,
  );

  const columnsCount = isMobile ? 2 : isTablet ? 1 : 3;

  const activeCaseIndex = cases.findIndex(
    (caseData) => caseData.id === activeCaseId,
  );

  const activeCase = cases[activeCaseIndex];

  const activeRowStart =
    Math.floor(activeCaseIndex / columnsCount) * columnsCount;

  const handleClick = (id: string) => {
    setActiveCaseId((prevId) => (prevId !== id ? id : null));
  };

  return (
    <Section
      sectionClassName="cases"
      title="События с PINA."
      slogan="Праздники в деталях"
      description="От идеи до первого коктейля: показываем площадки, подачу и детали мероприятий, на которых работал наш бар."
    >
      <div className="cases__inner">
        <ul
          className="cases__list"
          style={{
            gridTemplateColumns: `repeat(${columnsCount}, minmax(0, 1fr))`,
          }}
        >
          {cases.map((caseData, index) => (
            <>
              {activeCase && index === activeRowStart && (
                <li className="cases__details">
                  <CaseDetails data={activeCase} key={activeCase.id} />
                </li>
              )}
              <li className="cases__item">
                <CaseCard
                  data={caseData}
                  onClick={() => handleClick(caseData.id)}
                  isActiveCase={caseData.id === activeCaseId}
                />
              </li>
            </>
          ))}
        </ul>
        {/* {isMobile ? (
          <>
            {activeCase && (
              <CaseDetails data={activeCase} key={activeCase.id} />
            )}
            <CasesPreviewSlider />
          </>
        ) : (
        )} */}
      </div>
    </Section>
  );
};

export default Cases;
