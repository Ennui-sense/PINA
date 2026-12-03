import "./RequestResultModal.scss";

import type { RefObject } from "react";

import successImageSrc from "~/assets/images/success.png";
import errorImageSrc from "~/assets/images/error.png";

import CrossButton from "~/components/ui/CrossButton/CrossButton";

import clsx from "clsx";

interface RequestResultModalProps {
  ref: RefObject<HTMLDialogElement | null>;
  onClose: () => void;
  isSuccess: boolean;
}

const RequestResultModal = ({
  ref,
  onClose,
  isSuccess,
}: RequestResultModalProps) => {
  return (
    <dialog
      aria-labelledby="request-result-modal-title"
      aria-describedby="request-result-modal-description"
      className={clsx(
        "request-result-modal",
        `request-result-modal--${isSuccess ? "success" : "error"}`,
      )}
      ref={ref}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="request-result-modal__inner">
        <div className="request-result-modal__poster">
          <img
            src={isSuccess ? successImageSrc : errorImageSrc}
            alt=""
            width={isSuccess ? 224 : 179}
            height={isSuccess ? 136 : 141}
            loading="lazy"
            className="request-result-modal__image"
          />

          <CrossButton
            className="request-result-modal__close-button"
            onClick={onClose}
          />
        </div>

        <div className="request-result-modal__body">
          <h2
            id="request-result-modal-title"
            className="request-result-modal__status h3"
            tabIndex={-1}
            autoFocus
          >
            {isSuccess ? "Успешно!" : "Упс!"}
          </h2>
          <p
            id="request-result-modal-description"
            className="request-result-modal__description"
          >
            {isSuccess
              ? "Спасибо за обращение! Мы уже получили ваш запрос, свяжемся с вами в ближайшее время"
              : "Что-то пошло не так, попробуйте ещё раз"}
          </p>
        </div>
      </div>
    </dialog>
  );
};

export default RequestResultModal;
