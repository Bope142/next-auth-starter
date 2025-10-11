import axios, { AxiosError } from "axios";
import { NextResponse } from "next/server";

export const handleAxiosError = (error: AxiosError) => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      if (error.status === 404) {
        console.log("error.response.data", error.response.data);

        return NextResponse.json(
          {
            error:
              (error.response.data as { message?: string }).message ||
              "Oups ! Cette ressource est introuvable.",
          },
          { status: 404 }
        );
      }

      if (error.status === 401) {
        return NextResponse.json(
          {
            error:
              (error.response.data as { message?: string }).message ||
              "Veuillez vous connecter pour accéder à cette ressource.",
          },
          { status: 401 }
        );
      }

      if (error.status === 403) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data = error.response.data as any;

        if ("message" in data) {
          return NextResponse.json(
            {
              error: data.message,
            },
            { status: 403 }
          );
        }

        return NextResponse.json(
          {
            error:
              "Vous n’avez pas les droits nécessaires pour effectuer cette action.",
          },
          { status: 403 }
        );
      }

      if (error.status === 409) {
        return NextResponse.json(
          {
            error:
              (error.response.data as { message?: string }).message ||
              "Certaines informations sont déjà utilisées.",
          },
          { status: 409 }
        );
      }

      if (error.status === 422) {
        return NextResponse.json(
          {
            error:
              (error.response.data as { message?: string }).message ??
              "Une erreur de validation est survenue.",
          },
          { status: 422 }
        );
      }
      if (error.status === 405) {
        return NextResponse.json(
          {
            error:
              (error.response.data as { message?: string }).message ??
              "Méthode non autorisée.",
          },
          { status: 405 }
        );
      }

      return NextResponse.json(
        {
          error:
            (error.response.data as { message?: string }).message ??
            (error.response.data as { error?: string }).error ??
            error.response.data ??
            "Une erreur interne est survenue. Veuillez réessayer plus tard.",
        },
        {
          status: error.response.status,
        }
      );
    } else if (error.request) {
      // Requête envoyée mais pas de réponse reçue
      return NextResponse.json(
        {
          error:
            "Le service est temporairement indisponible. Veuillez réessayer plus tard.",
        },
        {
          status: 503,
        }
      );
    } else {
      // Erreur lors de la configuration de la requête
      return NextResponse.json(
        {
          error:
            "Une erreur interne est survenue. Veuillez réessayer plus tard.",
        },
        {
          status: 500,
        }
      );
    }
  } else {
    // Erreur non liée à Axios
    return NextResponse.json(
      {
        error: "Une erreur interne est survenue. Veuillez réessayer plus tard.",
      },
      {
        status: 500,
      }
    );
  }
};
