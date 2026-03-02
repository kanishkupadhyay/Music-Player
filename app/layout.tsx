"use client";

import "./globals.scss";
import SideBar from "@/Components/Organisms/SideBar/SideBar";
import Header from "@/Components/Organisms/Header/Header";
import Footer from "@/Components/Organisms/Footer/Footer";
import BottomMusicPlayer from "@/Components/Organisms/BottomMusicPlayer/BottomMusicPlayer";
import { Toaster } from "react-hot-toast";
import StoreProvider from "@/store/store-provider";
import UserAccessWrapper from "@/Components/Organisms/UserAccessWrapper/UserAccessWrapper";
import TopLoader from "@/Components/Molecules/TopLoader/TopLoader";
import { useState } from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <html lang="en">
      <body className="flex h-screen overflow-hidden">
        <StoreProvider>
          <UserAccessWrapper />

          {/* Sidebar */}
          <SideBar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          {/* Main content area */}
          <div className="flex-1 flex flex-col">
            {/* Header with hamburger toggle */}
            {!isSidebarOpen && (
              <Header onMenuClick={() => setIsSidebarOpen(true)} />
            )}

            {/* Top Loader */}
            <TopLoader />

            {/* Page content */}
            <main className="flex-1 overflow-auto">
              {children}
              <Toaster position="top-center" reverseOrder={false} />
              <Footer />
            </main>
          </div>

          {/* Bottom Music Player */}
          <BottomMusicPlayer />
        </StoreProvider>
      </body>
    </html>
  );
}
