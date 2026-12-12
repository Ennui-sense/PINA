import { createBrowserRouter, Outlet, ScrollRestoration } from "react-router";

import HomePage from "~/pages/Home/HomePage";
import ContactsPage from "~/pages/Contacts/ContactsPage";
import CasesPage from "~/pages/Cases/CasesPage";
import PricePage from "~/pages/Price/PricePage";
import NotFoundPage from "~/pages/NotFound/NotFoundPage";

import { casesLoader } from "~/pages/Cases/cases.loader";
import { homeLoader } from "~/pages/Home/home.loader";
import { ratesLoader } from "~/pages/Price/price.loader";

export const router = createBrowserRouter([
  {
    element: (
      <>
        <ScrollRestoration />
        <Outlet />
      </>
    ),
    children: [
      {
        path: "/",
        Component: HomePage,
        loader: homeLoader,
      },
      {
        path: "/contacts",
        Component: ContactsPage,
      },
      {
        path: "/cases",
        Component: CasesPage,
        loader: casesLoader,
      },
      {
        path: "/price",
        Component: PricePage,
        loader: ratesLoader,
      },
      {
        path: "*",
        Component: NotFoundPage,
      },
    ],
  },
]);
