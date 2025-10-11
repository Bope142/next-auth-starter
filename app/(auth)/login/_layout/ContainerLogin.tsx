"use client";

import React, { useTransition } from "react";
import { Form, Input, Button, Divider, addToast } from "@heroui/react";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import shemaLogin, { LoginFormData } from "@/validators/auth/validator.login";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockIcon, Mail } from "lucide-react";
import Link from "next/link";

export default function ContainerLogin() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/";
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(shemaLogin),
    mode: "onChange",
  });

  const onSubmit = (data: LoginFormData) => {
    startTransition(async () => {
      try {
        const requestLogin = await signIn("credentials", {
          redirect: false,
          email: data.email,
          password: data.password,
        });

        if (
          requestLogin?.error &&
          requestLogin.error !== "no_session" &&
          requestLogin.error !== "session_expired"
        ) {
          addToast({
            title: "Échec de la connexion",
            description:
              "Les identifiants fournis sont incorrects. Veuillez réessayer.",
            color: "danger",
            timeout: 3000,
          });
        } else {
          window.location.assign(callbackUrl);
        }
      } catch {
        addToast({
          title: "Échec de la connexion",
          description:
            "Une erreur s'est produite lors de la connexion. Veuillez réessayer.",
          color: "danger",
          timeout: 3000,
        });
      }
    });
  };

  const handleGoogleSignIn = () => {
    startTransition(async () => {
      await signIn("google", { redirect: false });
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 w-full">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2 text-black">Bienvenue</h1>
          <p className="text-default-500">Connectez-vous à votre compte</p>
        </div>

        <Form
          className="w-full flex flex-col gap-4 text-black"
          onSubmit={handleSubmit(onSubmit)}
        >
          <Input
            type="email"
            aria-label="Email"
            placeholder="Entrez votre email"
            labelPlacement="outside"
            endContent={<Mail className="w-4 h-4 text-gray-400" />}
            classNames={{
              inputWrapper: "border-1 shadow-none",
            }}
            variant="bordered"
            size="md"
            radius="full"
            {...register("email")}
            errorMessage={errors.email?.message}
            isInvalid={!!errors.email}
          />

          <Input
            type="password"
            aria-label="Mot de passe"
            placeholder="Entrez votre mot de passe"
            labelPlacement="outside"
            endContent={<LockIcon className="w-4 h-4 text-gray-400" />}
            classNames={{
              inputWrapper: "border-1 shadow-none",
            }}
            variant="bordered"
            size="md"
            radius="full"
            {...register("password")}
            errorMessage={errors.password?.message}
            isInvalid={!!errors.password}
          />

          <Button
            type="submit"
            className="w-full text-white bg-black"
            variant="shadow"
            size="md"
            radius="full"
            isLoading={isPending}
          >
            Se connecter
          </Button>
        </Form>

        <div className="my-6">
          <Divider />
          <div className="relative flex justify-center text-sm -mt-3">
            <span className="bg-background px-2 text-default-500">
              Ou continuez avec
            </span>
          </div>
        </div>

        <Button
          variant="bordered"
          className="w-full"
          startContent={
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          }
          onPress={handleGoogleSignIn}
        >
          Se connecter avec Google
        </Button>
        <div className="mt-6 text-center text-sm">
          <span className="text-default-500">
            Vous n&apos;avez pas de compte ?
            <Link
              href="/register"
              className="text-black font-semibold hover:underline"
            >
              Créer un compte
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
