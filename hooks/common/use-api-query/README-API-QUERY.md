# Système de Hooks API Génériques

## 📚 Vue d'ensemble

Ce système fournit des hooks réutilisables pour gérer tous vos appels API de manière cohérente et efficace. Il élimine la duplication de code et standardise la gestion des erreurs, du cache et de la pagination.

## 🎯 Hooks disponibles

### 1. `useApiQuery` - Hook de base (le plus flexible)

Le hook de base qui offre le maximum de contrôle et de flexibilité.

**Quand l'utiliser :**

- Quand vous avez besoin de configurations très spécifiques
- Pour des cas d'usage complexes non couverts par les autres hooks
- Quand vous voulez un contrôle total sur toutes les options

```typescript
const { data, isLoading, error } = useApiQuery<ResponseType>({
  queryKey: ["resource", id, filter],
  queryFn: () => fetchResource({ id, filter }),
  staleTime: 5 * 60 * 1000,
  usePagination: false,
  enabled: !!id,
});
```

### 2. `usePaginatedQuery` - Pour les listes avec pagination

Hook simplifié et optimisé spécifiquement pour les listes paginées.

**Quand l'utiliser :**

- Pour toutes les listes avec pagination
- Quand vous avez des paramètres comme `page`, `limit`, `status`, etc.
- Le cas d'usage le plus commun pour les listes de données

```typescript
const { data, isLoading } = usePaginatedQuery<OrdersListResponse>({
  queryKeyPrefix: "orders",
  queryFn: getOrders,
  params: {
    page: 1,
    limit: 10,
    status: "pending",
    timePeriod: "30d",
  },
});
```

**Avantages :**

- ✅ `keepPreviousData` activé automatiquement pour une pagination fluide
- ✅ Validation automatique de `page >= 1` et `limit >= 1`
- ✅ Construction automatique de la query key avec tous les paramètres
- ✅ Configuration optimale par défaut (retry: 2, staleTime: 5min)

### 3. `useDetailQuery` - Pour les détails d'une ressource

Hook simplifié pour récupérer les détails d'une ressource unique (par ID).

**Quand l'utiliser :**

- Pour récupérer les détails d'un élément spécifique
- Quand vous avez un ID et voulez les informations complètes
- Pour les pages de détails, vues, profils, etc.

```typescript
const { data, isLoading } = useDetailQuery<OrderDetail>({
  queryKeyPrefix: "order-detail",
  queryFn: () => getOrderDetails(orderId),
  id: orderId,
});
```

**Avantages :**

- ✅ `keepPreviousData` désactivé (pas nécessaire pour les détails)
- ✅ `refetchOnWindowFocus: false` (optimisé pour les détails)
- ✅ `retry: 1` (moins de tentatives car c'est généralement un problème d'ID)
- ✅ Validation automatique de l'ID

## 🚀 Guide de migration

### Avant (Code répétitif)

```typescript
"use client";

import { handleClientAuthError } from "@/libs/handleClientAuthError";
import { getListOrders } from "@/services/orders/service.order-list";
import { ListOrdersResponse } from "@/validators/orders/validator.order-list";
import {
  useQuery,
  UseQueryResult,
  keepPreviousData,
} from "@tanstack/react-query";

const getOrdersList = async (
  page: number,
  timePeriod: "7d" | "30d" | "90d" | "1y" | "all"
): Promise<ListOrdersResponse | null> => {
  try {
    const response = await getListOrders({ page, timePeriod });
    if (response?.data?.success === false) {
      handleClientAuthError(response.data.error, false);
      throw new Error(response.data.error.join(", "));
    } else {
      const data = response?.data?.data || null;
      return data;
    }
  } catch (error) {
    throw error;
  }
};

export const useGetListOrders = (
  page: number = 1,
  timePeriod: "7d" | "30d" | "90d" | "1y" | "all" = "all"
): UseQueryResult<ListOrdersResponse | null, Error> => {
  return useQuery<ListOrdersResponse | null, Error>({
    queryKey: ["list-orders", page, timePeriod],
    queryFn: () => getOrdersList(page, timePeriod),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
    retry: 2,
    enabled: page >= 1,
    placeholderData: keepPreviousData,
  });
};
```

**Problèmes :**

- ❌ ~65 lignes de code
- ❌ Duplication de la logique de gestion d'erreur
- ❌ Fonction wrapper `getOrdersList` nécessaire
- ❌ Configuration répétée dans chaque hook

### Après (Avec le nouveau système)

```typescript
"use client";

import { usePaginatedQuery } from "@/hooks/common/hook.use-api-query";
import { getListOrders } from "@/services/orders/service.order-list";
import { ListOrdersResponse } from "@/validators/orders/validator.order-list";
import { UseQueryResult } from "@tanstack/react-query";

export const useGetListOrders = (
  page: number = 1,
  timePeriod: "7d" | "30d" | "90d" | "1y" | "all" = "all"
): UseQueryResult<ListOrdersResponse | null, Error> => {
  return usePaginatedQuery<ListOrdersResponse>({
    queryKeyPrefix: "list-orders",
    queryFn: getListOrders,
    params: { page, timePeriod },
  });
};
```

**Avantages :**

- ✅ ~15 lignes de code (78% de réduction)
- ✅ Pas de duplication
- ✅ Pas de fonction wrapper
- ✅ Configuration automatique optimale
- ✅ Même API publique (backward compatible)

## 📖 Exemples d'utilisation

### Exemple 1 : Liste simple avec pagination

```typescript
export const useGetClients = (page: number = 1) => {
  return usePaginatedQuery<ClientsListResponse>({
    queryKeyPrefix: "clients",
    queryFn: getClients,
    params: { page, limit: 20 },
  });
};
```

### Exemple 2 : Liste avec filtres multiples

```typescript
interface GetOrdersParams {
  page: number;
  limit: number;
  status?: string;
  timePeriod?: string;
  search?: string;
}

export const useGetOrders = (params: GetOrdersParams) => {
  return usePaginatedQuery<OrdersListResponse>({
    queryKeyPrefix: "orders",
    queryFn: getOrders,
    params,
  });
};

// Utilisation dans un composant
function OrdersList() {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    status: "pending",
    timePeriod: "30d",
  });

  const { data, isLoading } = useGetOrders(filters);

  // ...
}
```

### Exemple 3 : Détails d'une ressource

```typescript
export const useGetClientDetails = (clientId: string) => {
  return useDetailQuery<ClientDetail>({
    queryKeyPrefix: "client-detail",
    queryFn: () => getClientDetails(clientId),
    id: clientId,
  });
};
```

### Exemple 4 : Options personnalisées

```typescript
export const useGetExpenses = (params: GetExpensesParams) => {
  return usePaginatedQuery<ExpensesListResponse>({
    queryKeyPrefix: "expenses",
    queryFn: getExpenses,
    params,
    options: {
      staleTime: 10 * 60 * 1000, // 10 minutes au lieu de 5
      retry: 3, // 3 tentatives au lieu de 2
      refetchOnWindowFocus: false, // Ne pas refetch au focus
    },
  });
};
```

### Exemple 5 : Hook avancé avec useApiQuery

```typescript
export const useGetDashboardStats = (enabled: boolean) => {
  return useApiQuery<DashboardStats>({
    queryKey: ["dashboard-stats"],
    queryFn: () => getDashboardStats(),
    staleTime: 2 * 60 * 1000, // 2 minutes
    refetchOnWindowFocus: true,
    retry: 3,
    enabled,
    usePagination: false,
    handleAuthErrors: true,
  });
};
```

## 🎨 Patterns recommandés

### Pattern 1 : Hook simple

Pour les cas simples sans paramètres complexes :

```typescript
export const useGetCategories = () => {
  return usePaginatedQuery<CategoriesResponse>({
    queryKeyPrefix: "categories",
    queryFn: getCategories,
    params: { page: 1, limit: 100 },
  });
};
```

### Pattern 2 : Hook avec paramètres

Pour les cas avec paramètres variables :

```typescript
export const useGetProducts = (page: number, filters: ProductFilters) => {
  return usePaginatedQuery<ProductsResponse>({
    queryKeyPrefix: "products",
    queryFn: getProducts,
    params: { page, ...filters },
  });
};
```

### Pattern 3 : Hook avec activation conditionnelle

Pour les requêtes qui ne doivent s'exécuter que sous certaines conditions :

```typescript
export const useGetOrderDetails = (orderId: string | null) => {
  return useDetailQuery<OrderDetail>({
    queryKeyPrefix: "order-detail",
    queryFn: () => getOrderDetails(orderId!),
    id: orderId || "",
    options: {
      enabled: !!orderId, // Ne s'exécute que si orderId existe
    },
  });
};
```

### Pattern 4 : Hook avec invalidation

Pour gérer les invalidations de cache :

```typescript
import { useQueryClient } from "@tanstack/react-query";

export const useOrderOperations = () => {
  const queryClient = useQueryClient();

  const invalidateOrders = () => {
    // Invalide tous les caches qui commencent par "orders"
    queryClient.invalidateQueries({ queryKey: ["orders"] });
  };

  return { invalidateOrders };
};
```

## 🔧 Configuration

### Options par défaut

Les hooks utilisent ces valeurs par défaut :

```typescript
// Pour usePaginatedQuery
{
  staleTime: 5 * 60 * 1000,        // 5 minutes
  refetchOnWindowFocus: true,       // Refetch au focus
  retry: 2,                         // 2 tentatives
  usePagination: true,              // keepPreviousData activé
  handleAuthErrors: true,           // Gestion auto des erreurs d'auth
}

// Pour useDetailQuery
{
  staleTime: 5 * 60 * 1000,        // 5 minutes
  refetchOnWindowFocus: false,      // Pas de refetch au focus
  retry: 1,                         // 1 tentative seulement
  usePagination: false,             // keepPreviousData désactivé
  handleAuthErrors: true,           // Gestion auto des erreurs d'auth
}
```

### Personnalisation

Vous pouvez surcharger n'importe quelle option :

```typescript
usePaginatedQuery({
  queryKeyPrefix: "orders",
  queryFn: getOrders,
  params: { page: 1 },
  options: {
    staleTime: 0, // Toujours considérer comme stale
    retry: 0, // Pas de retry
    refetchOnWindowFocus: false,
  },
});
```

## 🎯 Checklist de migration

Pour migrer un hook existant :

1. ✅ Identifier le type de hook :

   - Liste avec pagination → `usePaginatedQuery`
   - Détails d'une ressource → `useDetailQuery`
   - Cas complexe → `useApiQuery`

2. ✅ Supprimer la fonction wrapper (ex: `getOrdersList`)

3. ✅ Remplacer `useQuery` par le hook approprié

4. ✅ Configurer les paramètres :

   - `queryKeyPrefix` : nom de la ressource
   - `queryFn` : fonction de service
   - `params` ou `id` : paramètres de la requête

5. ✅ Ajouter des options personnalisées si nécessaire

6. ✅ Tester que tout fonctionne correctement

## 🐛 Dépannage

### La requête ne s'exécute pas

Vérifiez que `enabled` est à `true` (ou non défini) :

```typescript
// ❌ Mauvais
useDetailQuery({ ..., id: "", options: { enabled: true } })

// ✅ Bon
useDetailQuery({ ..., id: validId, options: { enabled: !!validId } })
```

### Les données ne se mettent pas à jour

Vérifiez le `staleTime`. Si trop long, les données ne seront pas refetch :

```typescript
options: {
  staleTime: 0, // Toujours refetch
}
```

### Erreurs d'authentification non gérées

Vérifiez que `handleAuthErrors` est bien à `true` (défaut) :

```typescript
useApiQuery({
  ...,
  handleAuthErrors: true, // Gestion automatique
})
```

## 📊 Performance

### Optimisations intégrées

- **keepPreviousData** : Affiche les données précédentes pendant le chargement de la nouvelle page (pagination fluide)
- **staleTime** : Réduit les appels API inutiles en cachant les données pendant 5 minutes
- **Query key** : Cache intelligent basé sur tous les paramètres
- **Retry strategy** : Réessaye automatiquement en cas d'échec réseau

### Conseils de performance

1. **Utilisez des query keys spécifiques** : Plus la key est spécifique, meilleur est le cache
2. **Ajustez staleTime** : Données statiques = staleTime élevé, données dynamiques = staleTime faible
3. **Utilisez enabled** : Évitez les requêtes inutiles avec des conditions
4. **Invalidez intelligemment** : Invalidez seulement ce qui a changé

## 🤝 Contribution

Pour ajouter de nouveaux patterns ou améliorer les hooks existants, suivez ces règles :

1. Gardez la compatibilité ascendante
2. Documentez tous les changements
3. Ajoutez des exemples d'utilisation
4. Testez avec différents cas d'usage

## 📝 Licence

Ce système fait partie du projet Bless Center Manager.
