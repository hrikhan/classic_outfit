import React from "react";
import { Outlet } from "react-router-dom";
import { AnnouncementBar } from "./AnnouncementBar";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFloatingButton } from "../common/WhatsAppFloatingButton";
import { ScrollToTop } from "../common/ScrollToTop";
import { CartDrawer } from "../cart/CartDrawer";

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollToTop />
      <AnnouncementBar />
      <Header />
      <main className="flex-1 w-full overflow-x-hidden pb-14 lg:pb-0">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppFloatingButton />
    </div>
  );
};
