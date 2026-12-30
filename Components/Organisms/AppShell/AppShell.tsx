"use client";

import { useState } from "react";
import SideBar from "@/Components/Organisms/SideBar/SideBar";
import Header from "@/Components/Organisms/Header/Header";
import Footer from "@/Components/Organisms/Footer/Footer";
import BottomMusicPlayer from "@/Components/Organisms/BottomMusicPlayer/BottomMusicPlayer";
import { Toaster } from "react-hot-toast";
import StoreProvider from "@/store/store-provider";
import UserAccessWrapper from "@/Components/Organisms/UserAccessWrapper/UserAccessWrapper";
import TopLoader from "@/Components/Molecules/TopLoader/TopLoader";

export default function AppShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <StoreProvider>
      <div className="flex h-full w-full min-w-0">
        <UserAccessWrapper />

        <SideBar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          {!isSidebarOpen && (
            <Header onMenuClick={() => setIsSidebarOpen(true)} />
          )}

          <TopLoader />

          <main className="flex min-h-0 flex-1 flex-col overflow-auto">
            <div className="flex-1">{children}</div>
            <Footer />
          </main>
          <Toaster position="top-center" reverseOrder={false} />
        </div>

        <BottomMusicPlayer />
      </div>
    </StoreProvider>
  );
}
