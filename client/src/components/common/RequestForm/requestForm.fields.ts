import type { RequestFormValues } from "~/schemas/requestSchema";

export const PHONE_MASK_OPTIONS = {
  mask: "+7 (___) ___-__-__",
  replacement: { _: /\d/ },
  showMask: false,
};

export type RequestField = {
  id: keyof RequestFormValues;
  placeholder: string;
  label: string;
  type: "input" | "textarea";
  inputType?: "text" | "number" | "email" | "tel" | "date";
  maskOptions?: {
    mask: string;
    replacement: { _: RegExp };
    showMask: boolean;
  };
  maxLength?: number;
  min?: number;
  max?: number;
  required?: boolean;
};

export const REQUEST_FIELDS: RequestField[] = [
  {
    id: "name",
    inputType: "text",
    placeholder: "Как к вам обращаться",
    label: "Имя",
    type: "input",
    required: true,
    maxLength: 25,
  },
  {
    id: "contact",
    inputType: "tel",
    placeholder: "+7 (999) 123-45-67",
    label: "Телефон",
    type: "input",
    maskOptions: PHONE_MASK_OPTIONS,
    required: true,
  },
  {
    id: "date",
    inputType: "date",
    placeholder: "ДД.ММ.ГГГГ",
    label: "Дата события",
    type: "input",
  },
  {
    id: "guests",
    inputType: "number",
    placeholder: "Например, 30",
    label: "Количество гостей",
    type: "input",
    min: 1,
    max: 999,
  },
  {
    id: "eventFormat",
    inputType: "text",
    placeholder: "Свадьба, корпоратив, вечеринка",
    label: "Формат мероприятия",
    type: "input",
    maxLength: 70,
  },
  {
    id: "comment",
    placeholder: "Опишите детали, которые считаете нужным знать бармену",
    label: "Комментарий",
    type: "textarea",
    maxLength: 500,
  },
];
