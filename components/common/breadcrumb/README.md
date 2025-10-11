# Composant Breadcrumb

Un composant Breadcrumb réutilisable avec HeroUI et Framer Motion qui inclut :

- Un bouton de retour avec animation
- Le titre de la page actuelle
- Une arborescence de navigation en bas
- **Design responsive complet** pour tous les écrans

## Utilisation

```tsx
import Breadcrumb, { BreadcrumbItem } from "@/components/common/breadcrumb/breadcrumb";

// Exemple simple
const breadcrumbItems: BreadcrumbItem[] = [
  { label: "Commandes", href: "/orders" },
  { label: "Proformas", href: "/orders/proforma" },
  { label: "Nouveau Proforma", isCurrentPage: true }
];

<Breadcrumb
  items={breadcrumbItems}
  currentPageTitle="Créer un nouveau proforma"
/>

// Avec bouton de retour personnalisé
<Breadcrumb
  items={breadcrumbItems}
  currentPageTitle="Créer un nouveau proforma"
  onBack={() => router.push("/orders/proforma")}
  backLabel="Retour aux proformas"
/>

// Sans bouton de retour
<Breadcrumb
  items={breadcrumbItems}
  currentPageTitle="Créer un nouveau proforma"
  showBackButton={false}
/>
```

## Props

| Prop               | Type               | Défaut   | Description                                        |
| ------------------ | ------------------ | -------- | -------------------------------------------------- |
| `items`            | `BreadcrumbItem[]` | -        | Tableau des éléments du breadcrumb                 |
| `currentPageTitle` | `string`           | -        | Titre de la page actuelle                          |
| `onBack`           | `() => void`       | -        | Fonction appelée lors du clic sur le bouton retour |
| `backLabel`        | `string`           | "Retour" | Texte du bouton retour                             |
| `showBackButton`   | `boolean`          | `true`   | Afficher/masquer le bouton retour                  |
| `className`        | `string`           | `""`     | Classes CSS additionnelles                         |

## Interface BreadcrumbItem

```tsx
interface BreadcrumbItem {
  label: string; // Texte affiché
  href?: string; // Lien de navigation (optionnel)
  isCurrentPage?: boolean; // Indique si c'est la page actuelle
}
```

## Fonctionnalités Responsive

### 📱 **Mobile (< 640px)**

- **Layout vertical** : Bouton retour au-dessus du titre
- **Breadcrumb simplifié** : Icône Home + "..." + dernier élément
- **Titre adaptatif** : Taille `text-xl` avec `break-words`
- **Bouton compact** : Texte "Retour" au lieu du label complet

### 📱 **Tablet (640px - 768px)**

- **Layout horizontal** : Bouton retour et titre côte à côte
- **Breadcrumb intermédiaire** : Affiche seulement les 2 derniers éléments
- **Troncature intelligente** : Limite à 12 caractères avec "..."
- **Texte raccourci** : "Acc" au lieu de "Accueil"

### 💻 **Desktop (> 768px)**

- **Layout complet** : Tous les éléments du breadcrumb visibles
- **Troncature modérée** : Limite à 15 caractères avec "..."
- **Titre large** : Taille `text-3xl` sur très grands écrans
- **Navigation complète** : Tous les éléments avec séparateurs

### 🎨 **Adaptations automatiques**

- **Espacement adaptatif** : `gap-2` sur mobile, `gap-3` sur desktop
- **Tailles de police** : `text-xs` à `text-3xl` selon l'écran
- **Largeurs maximales** : `max-w-[100px]` à `max-w-[150px]`
- **Flexbox responsive** : `flex-col` → `flex-row` selon la taille

## Fonctionnalités

- **Animations** : Utilise Framer Motion pour des transitions fluides
- **Navigation** : Intégration avec Next.js router
- **Responsive** : Design adaptatif avec breakpoints Tailwind CSS
- **Accessibilité** : Navigation sémantique avec `<nav>`
- **Thème** : Utilise les couleurs du thème HeroUI
- **Performance** : Troncature intelligente pour éviter les débordements
- **Mobile-first** : Approche mobile-first avec amélioration progressive

## Breakpoints Tailwind utilisés

- `sm:` - 640px et plus (tablet)
- `md:` - 768px et plus (tablet large)
- `lg:` - 1024px et plus (desktop)
- `xl:` - 1280px et plus (desktop large)

## Tests et Démonstrations

### 🧪 **Test Responsive Interactif**

Utilisez le composant `ResponsiveTestPage` pour tester le comportement responsive :

```tsx
import { ResponsiveTestPage } from "@/components/common/breadcrumb/responsive-test";

// Page de test avec simulateur de viewport
<ResponsiveTestPage />;
```

### 📱 **Exemples d'Utilisation**

Consultez `example-usage.tsx` pour des exemples concrets :

- `CategoriesPageExample` - Page de catégories
- `ProformaDetailExample` - Détail de proforma
- `CreatePageExample` - Page de création
- `LongTitleExample` - Gestion des titres longs
- `ResponsiveDemoExample` - Démonstration responsive

### 🎯 **Fonctionnalités de Test**

- **Simulateur de viewport** : Mobile, Tablet, Desktop
- **Titres longs** : Test de wrapping et troncature
- **Breadcrumbs complexes** : Navigation à plusieurs niveaux
- **Adaptations visuelles** : Voir les changements en temps réel
