import "./RequestForm.scss";

import Button from "~/components/ui/Button/Button";

import type { SubmitEvent } from "react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import { REQUEST_FIELDS } from "./requestForm.fields";

import RequestFormField from "../RequestFormField/RequestFormField";

import type { RequestFormValues } from "~/schemas/requestSchema";

import { sendRequest } from "./requestForm.api";

type FieldErrors = Partial<Record<keyof RequestFormValues, string>>;

interface RequestFormProps {
  onOpenModal: (returnFocusTo: HTMLElement | null) => void;
  setSuccess: (value: boolean) => void;
}

const RequestForm = ({ onOpenModal, setSuccess }: RequestFormProps) => {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [commentLength, setCommentLength] = useState<number>(0);
  const [hasDate, setHasDate] = useState(false);

  const submittingRef = useRef(false);

  function clearFieldError(field: keyof RequestFormValues) {
    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current) return;

    const form = event.currentTarget;
    const submitter = event.nativeEvent.submitter;
    const values = Object.fromEntries(new FormData(form));

    submittingRef.current = true;
    setIsSubmitting(true);

    let isSuccess = false;

    try {
      const { validateRequest } = await import("~/schemas/requestSchema");
      const result = validateRequest(values);

      if (!result.success) {
        const fieldErrors: FieldErrors = {};

        for (const field of REQUEST_FIELDS) {
          fieldErrors[field.id] = result.errors[field.id]?.[0];
        }

        setErrors(fieldErrors);
        return;
      }

      setErrors({});

      await sendRequest(result.data);

      form.reset();
      isSuccess = true;
    } catch (error) {
      console.error("Ошибка отправки заявки:", error);
    } finally {
      submittingRef.current = false;

      flushSync(() => {
        setIsSubmitting(false);
        setSuccess(isSuccess);
      });
    }

    onOpenModal(submitter);
  }

  return (
    <form
      className="request-form"
      action=""
      onSubmit={handleSubmit}
      noValidate
      onReset={() => {
        setCommentLength(0);
        setHasDate(false);
      }}
    >
      <div className="request-form__fields">
        {REQUEST_FIELDS.map((field) => (
          <RequestFormField
            data={field}
            key={field.id}
            error={errors[field.id]}
            showDatePlaceholder={field.inputType === "date" && !hasDate}
            characterCount={
              field.type === "textarea" ? commentLength : undefined
            }
            onChange={(event) => {
              clearFieldError(field.id);

              if (field.inputType === "date") {
                setHasDate(Boolean(event.currentTarget.value));
              }

              if (field.type === "textarea") {
                setCommentLength(event.currentTarget.value.length);
              }
            }}
          />
        ))}
      </div>

      <div className="request-form__sending">
        <Button
          className="request-form__button"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Отправляем..." : "Отправить"}
        </Button>

        <p className="request-form__text">
          * Отправляя форму, вы соглашаетесь на обработку персональных данных
        </p>
      </div>
    </form>
  );
};

export default RequestForm;
