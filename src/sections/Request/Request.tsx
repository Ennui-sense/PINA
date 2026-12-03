import "./Request.scss";

import Section from "~/components/ui/Section/Section";

import RequestForm from "~/components/common/RequestForm/RequestForm";
import RequestModal from "~/components/common/RequestResultModal/RequestResultModal";

import { useMediaQuery } from "~/hooks/useMediaQuery";
import { useState, useRef } from "react";

const Request = () => {
  const [success, setSuccess] = useState<boolean>(false);
	
	const isTablet = useMediaQuery("tablet");

  const dialogRef = useRef<HTMLDialogElement>(null);

  const openDialog = (returnFocusTo: HTMLElement | null) => {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    returnFocusTo?.focus({ preventScroll: true });
    dialog.showModal();
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  return (
    <Section
      title="Связаться с PINA."
      slogan="Расскажите о событии"
      sectionClassName="request"
      description="Укажите как можно больше деталей, это поможет нам быстрее обработать ваше предложение, а также разработать авторскую коктейльную карту и рассчитать стоимость"
      direction={!isTablet ? "row" : "column"}
    >
      <div className="request__body">
        <p className="request__title h3">Заявка на выездной бар</p>
        <p className="request__description">Поля со звёздочкой обязательны</p>

        <RequestForm onOpenModal={openDialog} setSuccess={setSuccess} />
      </div>

      <RequestModal ref={dialogRef} onClose={closeDialog} isSuccess={success} />
    </Section>
  );
};

export default Request;
