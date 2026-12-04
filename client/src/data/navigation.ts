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
    label: "Прайс",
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
