# MetricCard Component

Un composant réutilisable pour afficher des cartes de métriques avec icônes colorées, valeurs et actions optionnelles.

## Utilisation

```tsx
import { MetricCard } from "@/components/common/metric-card";
import { DollarSign } from "lucide-react";

<MetricCard
  icon={DollarSign}
  iconColor="orange"
  value="886 $"
  label="Montant total dépensé"
  actionText="Voir détails"
  onActionClick={() => console.log("Action clicked")}
/>;
```

## Props

| Prop              | Type                                                                                             | Default      | Description                          |
| ----------------- | ------------------------------------------------------------------------------------------------ | ------------ | ------------------------------------ |
| `icon`            | `LucideIcon`                                                                                     | -            | **Requis** - Icône à afficher        |
| `iconColor`       | `"orange" \| "green" \| "blue" \| "purple" \| "red" \| "yellow" \| "pink" \| "indigo" \| "teal"` | `"blue"`     | Couleur de l'icône                   |
| `value`           | `string \| number`                                                                               | -            | **Requis** - Valeur principale       |
| `label`           | `string`                                                                                         | -            | **Requis** - Label descriptif        |
| `actionText`      | `string`                                                                                         | -            | Texte du lien d'action               |
| `onActionClick`   | `() => void`                                                                                     | -            | Callback pour le clic sur l'action   |
| `actionIcon`      | `LucideIcon`                                                                                     | `ArrowRight` | Icône pour l'action                  |
| `topActionButton` | `ReactNode`                                                                                      | -            | Bouton personnalisé en haut à droite |
| `animationDelay`  | `number`                                                                                         | `0`          | Délai d'animation en secondes        |
| `className`       | `string`                                                                                         | `""`         | Classes CSS personnalisées           |
| `iconVariant`     | `"solid" \| "gradient" \| "outline"`                                                             | `"gradient"` | Style de l'icône                     |

## Variantes d'icônes

### Solid

```tsx
<MetricCard
  icon={DollarSign}
  iconColor="green"
  iconVariant="solid"
  value="€1,234"
  label="Balance"
/>
```

### Gradient (par défaut)

```tsx
<MetricCard
  icon={ShoppingBag}
  iconColor="orange"
  iconVariant="gradient"
  value="25"
  label="Commandes"
/>
```

### Outline

```tsx
<MetricCard
  icon={Users}
  iconColor="blue"
  iconVariant="outline"
  value="156"
  label="Clients"
/>
```

## Exemples

### Carte avec action

```tsx
<MetricCard
  icon={TrendingUp}
  iconColor="purple"
  value="45%"
  label="Croissance"
  actionText="Voir détails"
  onActionClick={() => router.push("/analytics")}
/>
```

### Carte avec bouton personnalisé

```tsx
<MetricCard
  icon={Eye}
  iconColor="green"
  value="2.3K"
  label="Vues"
  topActionButton={
    <Button isIconOnly variant="bordered" size="sm">
      <Settings className="w-4 h-4" />
    </Button>
  }
/>
```

### Carte simple

```tsx
<MetricCard icon={Calendar} iconColor="blue" value="2024" label="Année" />
```

## Animations

Le composant utilise Framer Motion pour des animations fluides :

- Apparition avec fade-in et scale
- Effet hover avec élévation
- Délai d'animation configurable

## Couleurs disponibles

- `orange` - Orange vif
- `green` - Vert
- `blue` - Bleu
- `purple` - Violet
- `red` - Rouge
- `yellow` - Jaune
- `pink` - Rose
- `indigo` - Indigo
- `teal` - Sarcelle
