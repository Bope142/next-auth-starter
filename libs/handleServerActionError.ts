import axios from "axios";
import { ZodError } from "zod";

const DEFAULT_VALIDATION_ERROR =
  "Il semble y avoir une erreur dans les informations que vous avez fournies. Si le problème persiste, veuillez contacter l'administrateur.";
const DEFAULT_SERVICE_UNAVAILABLE =
  "Oups ! Le service met plus de temps que prévu pour répondre. Veuillez patienter un instant ou actualisez la page pour vérifier.";
const DEFAULT_INTERNAL_ERROR =
  "Une erreur interne est survenue. Si le problème persiste, veuillez contacter l'administrateur.";
const DEFAULT_TIMEOUT_ERROR =
  "Le service met un peu trop de temps à répondre... Réessayez dans un moment.";
const DEFAULT_UNKNOWN_ERROR =
  "Oups ! Quelque chose s'est mal passé. Si le problème persiste, veuillez contacter l'administrateur.";
const DEFAULT_TRY_LATER_ERROR =
  "Une erreur interne est survenue. Si le problème persiste, veuillez contacter l'administrateur.";
const DEFAULT_NOT_FOUND_ERROR =
  "La ressource que vous recherchez n'existe pas.";
const DEFAULT_CONFLICT_ERROR = "Certaines informations sont déjà utilisées.";
const DEFAULT_FORBIDDEN_ERROR =
  "Vous n’avez pas les droits nécessaires pour effectuer cette action. Merci de contacter l'administrateur.";
const DEFAULT_METHOD_NOT_ALLOWED_ERROR = "Méthode non autorisée.";

/**
 * Handles errors from server actions and returns a standardized error object.
 * @param error - The error to handle
 * @returns An object with an array of error messages
 */
export const handleServerActionError = (
  error: unknown
): { error: string[] } => {
  // Handle Axios errors
  if (axios.isAxiosError(error)) {
    if (error.response) {
      if (error.response.status === 422) {
        const errors = error.response.data.error?.errors;
        const errorMessages = errors
          ? Object.values(errors)
              .flat()
              .map((msg) => msg)
          : [error.response.data.error?.message || DEFAULT_VALIDATION_ERROR];
        return { error: errorMessages };
      }

      if (error.response.status === 401) {
        return { error: [error.response.data.error] };
      }

      if (error.response.status === 403) {
        return {
          error: [error.response.data.error || DEFAULT_FORBIDDEN_ERROR],
        };
      }

      if (error.response.status === 503) {
        return { error: [DEFAULT_SERVICE_UNAVAILABLE] };
      }
      if (error.response.status === 404) {
        return {
          error: [
            (error.response.data as { error?: string }).error ||
              DEFAULT_NOT_FOUND_ERROR,
          ],
        };
      }
      if (error.response.status === 409) {
        return {
          error: [
            (error.response.data as { error?: string }).error ||
              DEFAULT_CONFLICT_ERROR,
          ],
        };
      }

      if (error.response.status === 405) {
        return {
          error: [DEFAULT_METHOD_NOT_ALLOWED_ERROR],
        };
      }

      console.error("Erreur de mutation:", error.response.data);
      return {
        error: [
          error.response.data ||
            error.response.data.error ||
            error.response.data.error.error ||
            error.response.data.error?.message ||
            DEFAULT_INTERNAL_ERROR,
        ],
      };
    }
    if (error.request) {
      return { error: [DEFAULT_TIMEOUT_ERROR] };
    }
    return { error: [DEFAULT_TRY_LATER_ERROR] };
  }
  // Handle Zod validation errors
  if (error instanceof ZodError) {
    return { error: [`Erreur de validation : ${error.message}`] };
  }
  // Handle general Error instances
  if (error instanceof Error) {
    return { error: [error.message] };
  }
  // Handle unknown errors
  return { error: [DEFAULT_UNKNOWN_ERROR] };
};
