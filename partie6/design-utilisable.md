# Design utilisable

## Interface navigable et interactive

Le **design utilisable** garantit que l'interface peut être naviguée et utilisée efficacement par tous les utilisateurs, indépendamment de leurs capacités motrices ou de leur mode d'interaction.

## Navigation clavier

### ⌨️ **Accessibilité clavier complète**

#### Tab order logique
```figma
Structure de navigation :
1. Header navigation
2. Main navigation
3. Page content
4. Sidebar (if applicable)
5. Footer links
6. Modal dialogs (last)

Implementation :
- tabindex="0" : Éléments interactifs
- tabindex="-1" : Éléments focusables programmatiquement
- tabindex="1+" : Éviter (ordre personnalisé)
```

#### Focus management
```figma
Focus indicators :
- 2px outline minimum
- Contraste 3:1 minimum
- Couleur visible (pas seulement dotted)
- Animation subtile si nécessaire

Visible focus :
- Keyboard navigation
- Screen reader navigation
- High contrast mode
- Zoom 200%
```

### 🎯 **Cibles de toucher**

#### Taille minimum
```figma
Boutons et liens :
- 44px × 44px minimum (recommandé)
- 24px × 24px minimum (absolu)
- Espacement 8px entre cibles

Mobile considerations :
- Zone thumb-friendly
- Pas de cibles en bordure
- Feedback tactile
- Gesture alternatives
```

#### Positionnement
```figma
Layout mobile :
- Cibles importantes en bas
- Navigation thumb-reachable
- Actions principales visibles
- Pas de scroll pour accéder

Desktop considerations :
- Cibles suffisantes pour souris
- Hover states informatifs
- Click tolerance
- Drag & drop accessible
```

## Timing et contrôle

### ⏱️ **Pas de timeout automatique**

#### Sessions préservées
```figma
Authentication :
- Sessions longues pour les tâches complexes
- Warning avant expiration
- Sauvegarde automatique du travail
- Reconnexion simplifiée

Formulaires :
- Pas de timeout pendant la saisie
- Sauvegarde automatique des brouillons
- Validation progressive
- Récupération après interruption
```

### 🎬 **Animations contrôlables**

#### Réduction des mouvements
```figma
prefers-reduced-motion :
- Respect des préférences système
- Alternatives statiques
- Animation essentielle seulement
- Performance améliorée

Controls disponibles :
- Bouton pause/stop
- Vitesse ajustable
- Mode statique optionnel
- Threshold configurable
```

## Saisie et interaction

### 📝 **Formulaires accessibles**

#### Labels et instructions
```figma
Association label-input :
- Label au-dessus ou à gauche
- for/id matching
- Instructions contextuelles
- Exemples de format

Types d'inputs :
- Text : Placeholder descriptif
- Select : Première option informative
- Radio : Groupement logique
- Checkbox : Labels explicites
```

#### Validation et erreurs
```figma
Messages d'erreur :
- Position : En-dessous du champ
- Description : Spécifique et actionable
- Icône : Indicateur visuel
- Focus : Retour automatique au champ

Real-time validation :
- Feedback immédiat
- Suggestions de correction
- Indicateurs de progression
- Validation finale au submit
```

### 🖱️ **Interactions alternatives**

#### Gestes tactiles
```figma
Multi-touch gestures :
- Pinch : Zoom avec boutons alternatifs
- Swipe : Navigation avec flèches
- Long press : Menu contextuel alternatif
- Shake : Undo avec bouton

Desktop alternatives :
- Right-click context menus
- Keyboard shortcuts
- Hover alternatives
- Drag & drop keyboard support
```

## Conclusion

Le **design utilisable** garantit que **tous les utilisateurs** peuvent interagir efficacement avec l'interface, quel que soit leur mode d'interaction ou leurs limitations motrices.

## Exercice : Testez l'utilisabilité

**Temps estimé : 60 minutes**

1. **Naviguez** entièrement au clavier
2. **Testez** la taille des cibles tactiles
3. **Vérifiez** l'absence de timeout
4. **Validez** les formulaires
5. **Testez** avec différents devices

---

*Continuons avec le design compréhensible.*
