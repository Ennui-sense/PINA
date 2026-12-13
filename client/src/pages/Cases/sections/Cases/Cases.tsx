import "./Cases.scss";

import Section from "~/components/ui/Section/Section";

import CaseDetails from "~/components/common/CaseDetails/CaseDetails";
import CaseCard from "~/components/common/CaseCard/CaseCard";

import { type Case } from "~/data/cases";

import { useState, Fragment } from "react";

import { useMediaQuery } from "~/hooks/useMediaQuery";

import {
  motion,
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
} from "motion/react";

interface CasesProps {
  cases: Case[];
}

const Cases = ({ cases }: CasesProps) => {
  const isTablet = useMediaQuery("tablet");

  const [activeCaseId, setActiveCaseId] = useState<string | null>(
    () => cases[0]?.id ?? null,
  );

  const columnsCount = isTablet ? 1 : 3;

  const activeCaseIndex = cases.findIndex(
    (caseData) => caseData.id === activeCaseId,
  );

  const activeCase = cases[activeCaseIndex];

  const activeRow = Math.floor(activeCaseIndex / columnsCount) + 1;

  const activeRowEnd = Math.min(activeRow * columnsCount, cases.length) - 1;

  const handleClick = (id: string) => {
    setActiveCaseId((prevId) => (prevId === id ? null : id));
  };

  return (
    <Section
      sectionClassName="cases"
      title="События с PINA."
      slogan="Праздники в деталях"
      description="От идеи до первого коктейля: показываем площадки, подачу и детали мероприятий, на которых работал наш бар."
    >
      <div className="cases__inner">
        <MotionConfig
          reducedMotion="user"
          transition={{
            type: "tween",
            duration: 0.3,
            ease: "easeInOut",
          }}
        >
          <LayoutGroup>
            <ul
              className="cases__list"
              style={{
                gridTemplateColumns: `repeat(${columnsCount}, minmax(0, 1fr))`,
                gridTemplateRows: activeCase
                  ? `repeat(${activeRow}, 1fr) auto`
                  : undefined,
              }}
            >
              {cases.map((caseData, index) => (
                <Fragment key={caseData.id}>
                  <motion.li className="cases__item" layout="position">
                    <CaseCard
                      data={caseData}
                      onClick={() => handleClick(caseData.id)}
                      isActive={caseData.id === activeCaseId}
                    />
                  </motion.li>

                  <AnimatePresence mode="popLayout" initial={false}>
                    {activeCase && index === activeRowEnd && (
                      <motion.li
                        key={activeCase.id}
                        className="cases__details"
                        layout="position"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                      >
                        <CaseDetails data={activeCase} />
                      </motion.li>
                    )}
                  </AnimatePresence>
                </Fragment>
              ))}
            </ul>
          </LayoutGroup>
        </MotionConfig>
      </div>
    </Section>
  );
};

export default Cases;
