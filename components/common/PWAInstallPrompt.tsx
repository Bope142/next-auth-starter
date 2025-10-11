"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download } from "lucide-react";
import { Button } from "@heroui/react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowInstallPrompt(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      console.log("Application installée avec succès");
    }

    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };

  const handleDismiss = () => {
    setShowInstallPrompt(false);
  };

  return (
    <AnimatePresence>
      {showInstallPrompt && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-4 right-4 z-50"
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 max-w-sm flex flex-row gap-4">
            <div className="flex flex-col items-center justify-center rounded-full bg-primary w-10 h-10 flex-none">
              <Download className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col items-start gap-2">
              <h3 className="text-sm text-neutral-900 font-semibold mb-2">
                Installer l&apos;application
              </h3>
              <p className="text-neutral-900 dark:text-neutral-300 mb-4 text-xs">
                Installez cette application sur votre appareil pour un accès
                rapide et une meilleure expérience.
              </p>
              <div className="flex gap-2">
                <Button
                  onPress={handleInstall}
                  className="bg-primary text-white "
                  size="sm"
                >
                  Installer
                </Button>
                <Button
                  onPress={handleDismiss}
                  size="sm"
                  variant="bordered"
                  className="border-1"
                >
                  Plus tard
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
