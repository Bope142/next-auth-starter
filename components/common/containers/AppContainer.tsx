"use client";

import "./style.css";
import React, { JSX } from "react";
import ClientOnly from "./ClientOnly";
import ToastMain from "./ToastMain";
import { LoadingProvider } from "@/contexts/Overlay/LoadingContext";
import { DrawerProvider } from "@/contexts/Drawer/DrawerContext";
import { ModalProvider } from "@/contexts/Modal/ModalContext";
import OverlayWaiting from "../overlay/OverlayWainting/OverlayWaiting";
import { SidebarProvider } from "@/contexts/SidebarApp/SidebarContext";
import { FullscreenProvider } from "@/contexts/FullscreenContext/context.fullscreen.context";

import ContentPage from "./ContentPage";

function AppContainer({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <ClientOnly>
      <>
        <LoadingProvider>
          <DrawerProvider>
            <ModalProvider>
              <FullscreenProvider>
                <SidebarProvider>
                  <main className="relative overflow-hidden  bg-gray-50 dark:bg-gray-900">
                    <ContentPage>{children}</ContentPage>
                  </main>
                  <ToastMain />
                  <OverlayWaiting />
                </SidebarProvider>
              </FullscreenProvider>
            </ModalProvider>
          </DrawerProvider>
        </LoadingProvider>
      </>
    </ClientOnly>
  );
}

export default AppContainer;
