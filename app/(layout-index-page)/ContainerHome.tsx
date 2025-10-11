"use client";

import AppContainer from "@/components/common/containers/AppContainer";
import { Avatar, Button, Spinner } from "@heroui/react";
import ThemeSwitch from "@/components/common/ThemeSwitch/ThemeSwitch";
import { signOut, useSession } from "next-auth/react";
import { getAvatarUrl } from "@/utils/utils";

const ContentUI = () => {
  const { data: session, status } = useSession();

  if (status === "loading" || !session) {
    return (
      <div className="flex items-center justify-center h-screen w-full">
        <Spinner color="primary" size="lg" />
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen w-full">
      <Avatar
        src={getAvatarUrl(session?.user?.username ?? "")}
        size="lg"
        className="mb-4"
      />
      <h1 className="text-3xl font-bold mb-2 text-black">
        Bienvenue 👋 {session?.user?.username}
      </h1>

      <p className="text-default-500">{session?.user?.email}</p>
      <ThemeSwitch />

      <Button
        color="primary"
        size="lg"
        className="mt-4 bg-black text-white"
        onPress={() => signOut({ redirect: true })}
        radius="full"
      >
        Se déconnecter
      </Button>
    </div>
  );
};

export default function ContainerHome() {
  return (
    <AppContainer>
      <ContentUI />
    </AppContainer>
  );
}
