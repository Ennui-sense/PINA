import "./RequestFormField.scss";

import type { RequestField } from "../RequestForm/requestForm.fields";

import { InputMask } from "@react-input/mask";

import clsx from "clsx";

import type { ChangeEventHandler } from "react";

import { formatDateForInput } from "~/lib/formatDateForInput";

interface RequestFormFieldProps {
  data: RequestField;
  error?: string;
  characterCount?: number;
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
}

const RequestFormField = ({
  data,
  error,
  onChange,
  characterCount,
}: RequestFormFieldProps) => {
  const {
    id,
    label,
    type,
    placeholder,
    maskOptions,
    min,
    max,
    maxLength,
    inputType,
    required,
  } = data;

  const today = new Date();

  const nextYear = new Date(today);
  nextYear.setFullYear(today.getFullYear() + 1);

  const inputProps = {
    id,
    name: id,
    placeholder,
    onChange,
    "aria-required": required || undefined,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-error` : undefined,
  };

  return (
    <div className="request-form-field">
      <div className="request-form-field__header">
        <label htmlFor={id} className="request-form-field__label">
          {label}
          {required && " *"}
        </label>

        {type === "textarea" && (
          <p className="request-form-field__length">
            {characterCount}/{maxLength}
          </p>
        )}
      </div>

      {type === "textarea" ? (
        <textarea
          {...inputProps}
          className="request-form-field__input request-form-field__textarea"
          maxLength={maxLength}
        ></textarea>
      ) : maskOptions ? (
        <InputMask
          {...inputProps}
          {...maskOptions}
          type="tel"
          className={clsx(
            "request-form-field__input",
            error && "request-form-field__input--error",
          )}
        />
      ) : (
        <input
          {...inputProps}
          type={inputType}
          className={clsx(
            "request-form-field__input",
            error && "request-form-field__input--error",
          )}
          min={inputType === "date" ? formatDateForInput(today) : min}
          max={inputType === "date" ? formatDateForInput(nextYear) : max}
          maxLength={maxLength}
        />
      )}

      {error && (
        <p id={`${id}-error`} className="request-form-field__error">
          {error}
        </p>
      )}
    </div>
  );
};

export default RequestFormField;
