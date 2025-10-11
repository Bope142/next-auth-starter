# Quick Start - Hooks API Génériques

## 🚀 En 30 Secondes

### Import

```typescript
import { usePaginatedQuery, useDetailQuery } from "@/hooks/common";
```

### Pour une Liste Paginée

```typescript
export const useGetOrders = (page: number, filters: Filters) => {
  return usePaginatedQuery<OrdersResponse>({
    queryKeyPrefix: "orders",
    queryFn: getOrders,
    params: { page, ...filters },
  });
};
```

### Pour des Détails

```typescript
export const useGetOrderDetails = (id: string) => {
  return useDetailQuery<OrderDetail>({
    queryKeyPrefix: "order-detail",
    queryFn: () => getOrderDetails(id),
    id,
  });
};
```

## 🎯 Choisir le Bon Hook

| Hook                | Quand l'Utiliser       | Exemple                      |
| ------------------- | ---------------------- | ---------------------------- |
| `usePaginatedQuery` | Listes avec page/limit | Orders, clients, products    |
| `useDetailQuery`    | Détails par ID         | Order detail, client profile |
| `useApiQuery`       | Cas complexes          | Dashboard stats, analytics   |

## ⚡ Template Express

### Copier-Coller pour Liste

```typescript
"use client";

import { usePaginatedQuery } from "@/hooks/common";
import { get[Resource] } from "@/services/[resource]/service.[resource]-list";
import { [Resource]Response } from "@/validators/[resource]/validator.[resource]-list";
import { UseQueryResult } from "@tanstack/react-query";

export const useGet[Resources] = (
  page: number = 1
): UseQueryResult<[Resource]Response | null, Error> => {
  return usePaginatedQuery<[Resource]Response>({
    queryKeyPrefix: "[resources]",
    queryFn: get[Resource],
    params: { page },
  });
};
```

### Copier-Coller pour Détails

```typescript
"use client";

import { useDetailQuery } from "@/hooks/common";
import { get[Resource]Details } from "@/services/[resource]/service.get-[resource]-details";
import { [Resource]Detail } from "@/validators/[resource]/validator.[resource]-detail";
import { UseQueryResult } from "@tanstack/react-query";

export const useGet[Resource]Details = (
  id: string
): UseQueryResult<[Resource]Detail | null, Error> => {
  return useDetailQuery<[Resource]Detail>({
    queryKeyPrefix: "[resource]-detail",
    queryFn: () => get[Resource]Details(id),
    id,
  });
};
```

## 📚 Documentation Complète

- **Guide Complet** : `hooks/common/README-API-QUERY.md`
- **Guide de Migration** : `docs/migration-guide-api-hooks.md`
- **Exemples** : `examples/api-query-usage.tsx`
- **Hooks Refactorisés** : `hooks/orders/hook.get-*-refactored.ts`

## 💡 Astuces

### Options Personnalisées

```typescript
usePaginatedQuery({
  queryKeyPrefix: "orders",
  queryFn: getOrders,
  params: { page: 1 },
  options: {
    staleTime: 10 * 60 * 1000, // 10 min
    retry: 3,
  },
});
```

### Activation Conditionnelle

```typescript
useDetailQuery({
  queryKeyPrefix: "order",
  queryFn: () => getOrder(id),
  id,
  options: {
    enabled: !!id, // Seulement si ID existe
  },
});
```

### Filtres Multiples

```typescript
const filters = {
  page: 1,
  limit: 10,
  status: "pending",
  search: "test",
};

usePaginatedQuery({
  queryKeyPrefix: "orders",
  queryFn: getOrders,
  params: filters, // Tous les filtres sont inclus
});
```

## ✅ Checklist Rapide

1. ⬜ Identifier le type : liste ou détails ?
2. ⬜ Choisir le hook : `usePaginatedQuery` ou `useDetailQuery`
3. ⬜ Configurer : `queryKeyPrefix`, `queryFn`, `params`/`id`
4. ⬜ Tester
5. ⬜ ✨ Fini !

## 🎉 Résultat

**Avant** : 65 lignes de code répétitif  
**Après** : 15 lignes de code propre  
**Gain** : 77% de code en moins !
