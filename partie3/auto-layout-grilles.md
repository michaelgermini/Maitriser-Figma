# Auto-layout et grilles

## Introduction à l'auto-layout

L'**auto-layout** est une fonctionnalité révolutionnaire de Figma qui permet de créer des composants **responsive** et **maintenables**. Il transforme la façon dont nous pensons la mise en page.

## Auto-layout : Principes fondamentaux

### 🎯 **Qu'est-ce que l'auto-layout ?**

#### Définition
```figma
L'auto-layout est un système de mise en page qui ajuste automatiquement la taille et la position des éléments en fonction de leur contenu.

Avantages :
- Responsive design automatisé
- Maintenance simplifiée
- Cohérence garantie
- Développement accéléré
```

#### Activation
```figma
1. Sélectionnez les objets
2. Right-click → Add auto-layout
3. Ou : Shift + A (raccourci)
4. Ou : Properties panel → Auto-layout
```

### 📐 **Propriétés de l'auto-layout**

#### Direction
```figma
Horizontal :
- Éléments côte à côte
- Largeur adaptative
- Navigation, buttons, cards

Vertical :
- Éléments empilés
- Hauteur adaptative
- Listes, formulaires, contenu
```

#### Alignment
```figma
Horizontal alignment :
- Left : Alignement à gauche
- Center : Centré
- Right : Alignement à droite
- Space between : Espacement égal

Vertical alignment :
- Top : Haut
- Center : Milieu
- Bottom : Bas
- Space between : Espacement vertical
```

#### Spacing et padding
```figma
Spacing between items :
- Espace entre éléments enfants
- Uniforme ou variable
- 8px, 16px, 24px, 32px standards

Padding :
- Espace intérieur du conteneur
- 4 directions : Top, Right, Bottom, Left
- Ou : All sides uniform
```

## Auto-layout avancé

### 🧩 **Composants auto-layout**

#### Boutons adaptatifs
```figma
Button structure :
- Container auto-layout (horizontal)
- Icon (fixed width)
- Text (flexible)
- Spacing : 8px between

Behavior :
- Width adjusts to text content
- Icon remains proportional
- Padding maintains touch targets
```

#### Cards responsive
```figma
Card layout :
- Container (vertical auto-layout)
- Image (fixed aspect ratio)
- Title (auto-resize)
- Description (multi-line)
- Actions (horizontal layout)

Responsive behavior :
- Width : Flexible (280px - 400px)
- Height : Content-driven
- Image : Maintains aspect ratio
```

### 📱 **Responsive design**

#### Breakpoints management
```figma
Mobile-first approach :
1. Design mobile (375px)
2. Add tablet breakpoint (768px)
3. Optimize desktop (1024px+)

Implementation :
- Min/Max width constraints
- Wrap behavior
- Content reflow
```

#### Multi-device preview
```figma
Frame properties :
- Responsive : Width adjusts
- Fixed : Maintains dimensions
- Fill : Full container width

Testing :
- Multiple frame sizes
- Content overflow handling
- Touch target preservation
```

## Grilles de mise en page

### 📊 **Système de grilles**

#### Types de grilles
```figma
Layout grids :
- Colonnes uniformes
- Gutters définis
- Marges cohérentes

Custom grids :
- Largeurs variables
- Alignements spéciaux
- Grilles asymétriques

Baseline grids :
- Alignement typographique
- Rythme vertical
- Consistance textuelle
```

#### Configuration des grilles
```figma
View → Layout grids :
- Columns : Nombre de colonnes
- Gutter : Espace entre colonnes
- Margins : Espace des bords

Advanced options :
- Center guides
- Row height
- Grid colors
- Snap behavior
```

### 🎨 **Grilles courantes**

#### Bootstrap grid (12 colonnes)
```figma
Configuration :
- 12 colonnes
- Gutter : 24px
- Margins : 24px (mobile) - 48px (desktop)

Breakpoints :
- XS (320px) : 1 colonne
- SM (576px) : 4 colonnes
- MD (768px) : 8 colonnes
- LG (992px) : 12 colonnes
- XL (1200px) : 12 colonnes + margins
```

#### Material Design (8dp)
```figma
Base unit : 8dp
- Components : Multiples de 8dp
- Spacing : 4dp, 8dp, 16dp, 24dp, 32dp
- Touch targets : 48dp minimum

Grid system :
- 4dp baseline
- 8dp keylines
- 16dp padding standard
- 24dp section spacing
```

#### Apple HIG (4pt)
```figma
Base unit : 4pt
- All measurements multiples of 4
- Text baselines : 4pt grid
- Icons : 20pt, 24pt, 28pt, 32pt
- Touch targets : 44pt minimum

Layout principles :
- Left-aligned primary content
- Center-aligned secondary content
- 16pt standard spacing
```

## Techniques avancées

### 🔄 **Nested auto-layout**

#### Structure imbriquée
```figma
Card component :
├── Container (vertical)
│   ├── Header (horizontal)
│   │   ├── Avatar (fixed)
│   │   └── Title (flexible)
│   ├── Content (vertical)
│   └── Actions (horizontal)
```

#### Behavior cascade
```figma
Parent changes trigger child adjustments :
- Container resizes → Content reflows
- Content updates → Actions reposition
- Actions change → Container height adjusts

Benefits :
- Maintains relationships
- Preserves spacing
- Scales consistently
```

### 📏 **Constraints et resizing**

#### Resizing behavior
```figma
Fixed :
- Maintains exact dimensions
- No adaptation to content
- Use : Icons, logos

Hug contents :
- Adapts to content size
- Minimum viable dimensions
- Use : Text, buttons

Fill container :
- Takes full available space
- Maintains proportions
- Use : Backgrounds, images
```

#### Constraints avancées
```figma
Center constraints :
- Maintains position during resize
- Useful for absolute positioning
- Preserves design intent

Scale constraints :
- Proportional resizing
- Maintains aspect ratio
- Useful for responsive images
```

## Design responsive

### 📱 **Mobile-first design**

#### Principes fondamentaux
```figma
1. Start with mobile layout
2. Enhance for larger screens
3. Progressive disclosure
4. Touch-first interactions
5. Performance optimization
```

#### Implementation
```figma
Mobile base (320px-375px) :
- Single column layout
- Large touch targets (44px)
- Simplified navigation
- Essential content only

Enhancements :
- Tablet (768px) : 2-column, more features
- Desktop (1024px+) : Full layout, advanced features
```

### 🎯 **Responsive patterns**

#### Navigation patterns
```figma
Mobile navigation :
- Hamburger menu
- Bottom tab bar
- Slide-out drawer

Tablet navigation :
- Collapsible sidebar
- Top navigation + breadcrumbs
- Hybrid approaches

Desktop navigation :
- Full horizontal menu
- Mega dropdowns
- Global search
```

#### Content layouts
```figma
Single column (mobile) :
- Hero, content, CTA stacked
- Easy scrolling
- Focused experience

Multi-column (desktop) :
- Sidebar + main content
- Grid layouts
- Complex information architecture

Adaptive layouts :
- 1 column → 2 columns → 3 columns
- Content priority adjustment
- Feature toggles
```

## Auto-layout et prototypage

### 🔗 **Interactions responsives**

#### Hover states
```figma
Button auto-layout :
- Normal : Default padding
- Hover : Increased padding
- Smart animate transition

Implementation :
- Component variants
- Interactive states
- Smooth transitions
```

#### Touch interactions
```figma
Touch targets :
- Minimum 44px × 44px
- 8px spacing between targets
- Clear visual feedback
- Appropriate sizing for thumbs

Mobile-optimized :
- Swipe gestures
- Pull-to-refresh
- Long-press menus
```

### 🎬 **Animations fluides**

#### Smart animate
```figma
Animation principles :
- Same layer names
- Similar structures
- Consistent positioning
- Smooth transitions

Examples :
- Button expansion
- Card flip
- Modal entrance
- Navigation slide
```

#### Motion design
```figma
Timing functions :
- Ease out : Natural deceleration
- Ease in : Gradual acceleration
- Linear : Constant speed
- Custom : Advanced curves

Duration guidelines :
- Micro-interactions : 100-200ms
- UI transitions : 200-300ms
- Page transitions : 300-500ms
```

## Performance et optimisation

### ⚡ **Optimisation auto-layout**

#### Best practices
```figma
Layer count :
- Minimize nested auto-layouts
- Flatten when possible
- Use components strategically

Complexity management :
- Simple layouts for mobile
- Progressive enhancement
- Performance testing
```

#### Debugging
```figma
Common issues :
- Infinite loops in calculations
- Conflicting constraints
- Overflow handling

Solutions :
- Check constraint logic
- Test on multiple screen sizes
- Validate component structure
```

## Études de cas

### 🏪 **E-commerce responsive**

#### Product grid
```figma
Auto-layout structure :
- Container (horizontal wrap)
  ├── Product card (vertical)
  │   ├── Image (fixed aspect ratio)
  │   ├── Title (auto-resize)
  │   ├── Price (horizontal)
  │   └── CTA button (full width)

Responsive behavior :
- Mobile : 1 column, stacked info
- Tablet : 2 columns, condensed
- Desktop : 3-4 columns, full details
```

### 📱 **Dashboard adaptatif**

#### Navigation system
```figma
Mobile :
- Bottom tab bar (auto-layout)
- Icons + labels
- 5 items maximum

Tablet :
- Side navigation (auto-layout)
- Collapsible sections
- Search integration

Desktop :
- Top navigation (auto-layout)
- Dropdown menus
- Breadcrumb navigation
```

### 📰 **Article responsive**

#### Content hierarchy
```figma
Reading experience :
- Hero image (responsive)
- Title (responsive typography)
- Byline (horizontal auto-layout)
- Article body (constrained width)
- Related content (grid)

Typography scaling :
- Mobile : 16px base
- Tablet : 18px base
- Desktop : 20px base
```

## Conclusion

L'auto-layout et les grilles sont les **outils de la modernité** en design. Ils permettent de créer des expériences qui s'adaptent naturellement aux différents contextes d'utilisation.

> **Rappel :** Commencez simple avec l'auto-layout, puis complexifiez. Un système bien pensé est plus important que des fonctionnalités avancées.

## Exercice : Créez un système responsive

**Temps estimé : 120 minutes**

1. **Analysez** les besoins responsive d'un projet
2. **Créez** une grille cohérente pour 3 breakpoints
3. **Construisez** des composants auto-layout
4. **Testez** le comportement sur différentes tailles
5. **Optimisez** pour la performance et l'accessibilité

**Bonus :**
- ✅ Système de grilles documenté
- ✅ Composants responsive testés
- ✅ Animations fluides implémentées
- ✅ Performance optimisée
- ✅ Guidelines créées

---

*Dans le prochain chapitre, nous explorerons les styles et composants pour créer un système de design cohérent.*
