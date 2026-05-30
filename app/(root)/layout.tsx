import Footer from "@/components/Footer";
import Header from "@/components/Header";
import React from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <main >
        <Header />
      {children}
      <Footer />
    </main>
  );
};

export default Layout;