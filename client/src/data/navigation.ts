export type NavigationItem = {
  label: string;
  href: string;
};

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    label: "Главная",
    href: "/",
  },
  {
    label: "Тарифы",
    href: "/price",
  },
  {
    label: "Кейсы",
    href: "/cases",
  },
  {
    label: "Контакты",
    href: "/contacts",
  },
];
