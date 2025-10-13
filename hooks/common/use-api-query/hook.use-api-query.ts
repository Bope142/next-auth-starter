"use client";

import { handleClientAuthError } from "@/libs/handleClientAuthError";
import {
  useQuery,
  UseQueryResult,
  keepPreviousData,
  UseQueryOptions,
} from "@tanstack/react-query";

/**
 * Configuration générique pour les requêtes API
 */
export interface ApiQueryConfig<TData> {
  /** Clé unique pour identifier la requête dans le cache */
  queryKey: (string | number | boolean | undefined | null)[];

  /** Fonction qui effectue l'appel API */
  queryFn: () => Promise<
    | { data?: { success: boolean; error?: string[]; data?: TData } }
    | { success: true; data: TData }
    | { success: false; error: string[] }
  >;

  /** Durée pendant laquelle les données sont considérées comme fraîches (en ms) */
  staleTime?: number;

  /** Refetch automatique quand la fenêtre reprend le focus */
  refetchOnWindowFocus?: boolean;

  /** Nombre de tentatives en cas d'échec */
  retry?: number;

  /** Condition pour activer/désactiver la requête */
  enabled?: boolean;

  /** Utiliser keepPreviousData pour une pagination fluide */
  usePagination?: boolean;

  /** Gestion automatique des erreurs d'authentification */
  handleAuthErrors?: boolean;

  /** Options supplémentaires de useQuery */
  additionalOptions?: Partial<UseQueryOptions<TData | null, Error>>;
}

/**
 * Hook générique pour les requêtes API avec gestion automatique des erreurs
 *
 * Ce hook encapsule la logique commune de tous les appels API :
 * - Gestion automatique des erreurs d'authentification
 * - Support de la pagination avec keepPreviousData
 * - Configuration flexible et réutilisable
 * - Type-safe avec TypeScript
 *
 * @template TData - Type de données retournées par l'API
 * @param {ApiQueryConfig<TData>} config - Configuration de la requête
 * @returns {UseQueryResult<TData | null, Error>} Résultat de la requête
 *
 * @example
 * // Exemple avec pagination
 * const { data, isLoading } = useApiQuery({
 *   queryKey: ["orders", page, filters],
 *   queryFn: () => getOrders({ page, ...filters }),
 *   usePagination: true,
 *   staleTime: 5 * 60 * 1000,
 * });
 *
 * @example
 * // Exemple sans pagination (détails)
 * const { data, isLoading } = useApiQuery({
 *   queryKey: ["order-detail", id],
 *   queryFn: () => getOrderDetails(id),
 *   enabled: !!id,
 *   refetchOnWindowFocus: false,
 * });
 */
export const useApiQuery = <TData>(
  config: ApiQueryConfig<TData>
): UseQueryResult<TData | null, Error> => {
  const {
    queryKey,
    queryFn,
    staleTime = 5 * 60 * 1000, // 5 minutes par défaut
    refetchOnWindowFocus = true,
    retry = 2,
    enabled = true,
    usePagination = false,
    handleAuthErrors = true,
    additionalOptions = {},
  } = config;

  // Fonction wrapper qui gère automatiquement les erreurs
  const wrappedQueryFn = async (): Promise<TData | null> => {
    try {
      const response = await queryFn();

      // Format 1: { success: false; error: string[] }
      if ("success" in response && response.success === false) {
        // Gestion automatique des erreurs d'authentification
        if (handleAuthErrors && "error" in response && response.error) {
          handleClientAuthError(response.error, handleAuthErrors);
        }
        throw new Error(
          ("error" in response && response.error?.join(", ")) ||
            "Une erreur est survenue"
        );
      }

      // Format 2: { success: true; data: TData }
      if (
        "success" in response &&
        response.success === true &&
        "data" in response
      ) {
        return response.data ?? null;
      }

      // Format 3 (legacy): { data?: { success: boolean; error?: string[]; data?: TData } }
      if ("data" in response && response.data?.success === false) {
        // Gestion automatique des erreurs d'authentification
        if (handleAuthErrors && response.data.error) {
          handleClientAuthError(response.data.error, handleAuthErrors);
        }
        throw new Error(
          response.data.error?.join(", ") || "Une erreur est survenue"
        );
      }

      // Retourner les données ou null
      return response?.data?.data ?? null;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  return useQuery<TData | null, Error>({
    queryKey,
    queryFn: wrappedQueryFn,
    staleTime,
    refetchOnWindowFocus,
    retry,
    enabled,
    // Utiliser keepPreviousData si la pagination est activée
    ...(usePagination && { placeholderData: keepPreviousData }),
    // Permettre des options supplémentaires
    ...additionalOptions,
  });
};

/**
 * Configuration spécifique pour les requêtes avec pagination
 */
export interface PaginatedQueryParams {
  page?: number;
  limit?: number;
  [key: string]: string | number | boolean | undefined | null; // Permet d'ajouter d'autres filtres
}

/**
 * Hook simplifié pour les requêtes avec pagination
 *
 * Wrapper autour de useApiQuery avec des valeurs par défaut optimisées pour la pagination
 *
 * @template TData - Type de données retournées
 * @template TParams - Type des paramètres de pagination
 * @param {Object} config - Configuration
 * @param {string} config.queryKeyPrefix - Préfixe de la clé de requête (ex: "orders")
 * @param {Function} config.queryFn - Fonction d'appel API
 * @param {TParams} config.params - Paramètres de pagination et filtres
 * @param {Object} config.options - Options supplémentaires
 * @returns {UseQueryResult<TData | null, Error>}
 *
 * @example
 * const { data, isLoading } = usePaginatedQuery({
 *   queryKeyPrefix: "orders",
 *   queryFn: getOrders,
 *   params: { page: 1, limit: 10, status: "pending" },
 * });
 */
export const usePaginatedQuery = <
  TData,
  TParams extends PaginatedQueryParams = PaginatedQueryParams
>(config: {
  queryKeyPrefix: string;
  queryFn: (
    params: TParams
  ) => Promise<
    | { data?: { success: boolean; error?: string[]; data?: TData } }
    | { success: true; data: TData }
    | { success: false; error: string[] }
  >;
  params?: TParams;
  options?: Partial<ApiQueryConfig<TData>>;
}): UseQueryResult<TData | null, Error> => {
  const {
    queryKeyPrefix,
    queryFn,
    params = {} as TParams,
    options = {},
  } = config;
  const { page = 1, limit = 10, ...otherParams } = params;

  // Construire la clé de requête avec tous les paramètres
  const queryKey = [
    queryKeyPrefix,
    page,
    limit,
    ...Object.values(otherParams).filter((v) => v !== undefined && v !== null),
  ];

  return useApiQuery<TData>({
    queryKey,
    queryFn: () => queryFn(params),
    usePagination: true,
    enabled: page >= 1 && limit >= 1 && options.enabled !== false,
    refetchOnWindowFocus: true,
    retry: 2,
    ...options,
  });
};

/**
 * Hook simplifié pour les requêtes de détails (sans pagination)
 *
 * Wrapper autour de useApiQuery avec des valeurs par défaut optimisées pour les détails
 *
 * @template TData - Type de données retournées
 * @param {Object} config - Configuration
 * @param {string} config.queryKeyPrefix - Préfixe de la clé de requête (ex: "order-detail")
 * @param {Function} config.queryFn - Fonction d'appel API
 * @param {string|number} config.id - ID de la ressource
 * @param {Object} config.options - Options supplémentaires
 * @returns {UseQueryResult<TData | null, Error>}
 *
 * @example
 * const { data, isLoading } = useDetailQuery({
 *   queryKeyPrefix: "order-detail",
 *   queryFn: () => getOrderDetails(id),
 *   id,
 * });
 */
export const useDetailQuery = <TData>(config: {
  queryKeyPrefix: string;
  queryFn: () => Promise<
    | { data?: { success: boolean; error?: string[]; data?: TData } }
    | { success: true; data: TData }
    | { success: false; error: string[] }
  >;
  id: string | number;
  options?: Partial<ApiQueryConfig<TData>>;
}): UseQueryResult<TData | null, Error> => {
  const { queryKeyPrefix, queryFn, id, options = {} } = config;

  return useApiQuery<TData>({
    queryKey: [queryKeyPrefix, id],
    queryFn,
    usePagination: false,
    enabled: !!id && options.enabled !== false,
    refetchOnWindowFocus: false,
    retry: 1,
    ...options,
  });
};
