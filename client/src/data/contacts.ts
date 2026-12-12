import VkIcon from "~/assets/icons/vk.svg?react";
import TelegramIcon from "~/assets/icons/telegram.svg?react";
import PhoneIcon from "~/assets/icons/phone.svg?react";

export type SocialLink = {
  id: number;
  label: string;
  Icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  href: string;
};

export type ContactMethod = SocialLink & {
  description?: string;
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 1,
    Icon: VkIcon,
    label: "ВКонтакте",
    href: "https://vk.ru/trak_er",
  },
  {
    id: 2,
    Icon: TelegramIcon,
    label: "Telegram",
    href: "https://t.me/PINABAR",
  }
];

export const CONTACT_METHODS: ContactMethod[] = [
  {
    id: 1,
    Icon: VkIcon,
    label: "ВКонтакте",
    href: "https://vk.ru/trak_er",
  },
  {
    id: 2,
    Icon: TelegramIcon,
    label: "Telegram",
    href: "https://t.me/PINABAR",
  },
  {
    id: 3,
    Icon: PhoneIcon,
    label: "Позвонить нам",
    href: "tel:+79194904511",
    description: "+7 919 490-45-11",
  },
];
