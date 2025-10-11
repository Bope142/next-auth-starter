"use client";

import React, { JSX } from "react";
import ClientOnly from "./ClientOnly";
import { LoadingProvider } from "@/contexts/Overlay/LoadingContext";
import { DrawerProvider } from "@/contexts/Drawer/DrawerContext";
import { ModalProvider } from "@/contexts/Modal/ModalContext";
import ToastMain from "./ToastMain";
import OverlayWaiting from "../overlay/OverlayWainting/OverlayWaiting";
import "./style.css";

/**
 * ViewApp component that wraps its children with several context providers.
 *
 * @param {Object} props - The component props.
 * @param {React.ReactNode} props.children - The child components to be rendered within the ViewApp.
 * @returns {JSX.Element} The rendered component with context providers.
 *
 * The component includes the following providers:
 * - ClientOnly: Ensures the children are only rendered on the client side.
 * - LoadingProvider: Provides loading state management.
 * - DrawerProvider: Manages the state of a drawer component.
 * - ModalProvider: Manages the state of modal components.
 *
 * Additionally, the component includes:
 * - A main container with specific styling classes.
 * - ToastMain: A component for displaying toast notifications.
 * - OverlayWaiting: A component for displaying an overlay while waiting.
 */
function ViewApp({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <ClientOnly>
      <LoadingProvider>
        <DrawerProvider>
          <ModalProvider>
            <main className="app-view bg-slate-50 flex flex-col md:flex-row  h-screen scrollable overflow-y-auto overflow-x-hidden">
              {children}
            </main>
            <ToastMain />
            <OverlayWaiting />
          </ModalProvider>
        </DrawerProvider>
      </LoadingProvider>
    </ClientOnly>
  );
}

export default ViewApp;
