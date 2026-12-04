import type { ReactNode } from "react";

import Footer from "~/components/common/Footer/Footer";

interface MainLayoutProps {
  children: ReactNode;
  header: ReactNode;
  className?: string;
}

const MainLayout = ({ children, className, header }: MainLayoutProps) => {
  return (
    <>
      {header}

      <main className={className}>{children}</main>

      <Footer />
    </>
  );
};

export default MainLayout;
