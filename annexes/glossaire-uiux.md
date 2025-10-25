# Glossaire des termes UI/UX

## Termes fondamentaux

### 🎨 **Design UI/UX**

#### UI (User Interface)
```figma
Interface utilisateur :
- Éléments visuels
- Composants interactifs
- Design graphique
- Mise en page

Exemples :
- Boutons, menus, formulaires
- Couleurs, typographie, icônes
- Layout, spacing, alignment
```

#### UX (User Experience)
```figma
Expérience utilisateur :
- Parcours utilisateur
- Interactions et workflows
- Satisfaction et utilisabilité
- Résolution de problèmes

Exemples :
- Navigation intuitive
- Process simplifiés
- Feedback approprié
- Accessibilité
```

### 🏗️ **Design System**

#### Components
```figma
Éléments réutilisables :
- Buttons, inputs, cards
- Navigation, modals, tooltips
- Variants et états
- Design tokens

Structure :
- Atoms (éléments de base)
- Molecules (groupes simples)
- Organisms (sections complexes)
- Templates (structures)
- Pages (expériences complètes)
```

#### Design Tokens
```figma
Variables de design :
- Colors (palette, semantic)
- Typography (fonts, sizes, weights)
- Spacing (scale, margins, padding)
- Shadows (elevation levels)
- Animations (duration, easing)
```

## Termes techniques

### 📱 **Responsive Design**

#### Breakpoints
```figma
Points de rupture :
- Mobile : 320px - 767px
- Tablet : 768px - 1023px
- Desktop : 1024px - 1439px
- Large : 1440px+

Strategies :
- Mobile-first approach
- Progressive enhancement
- Adaptive layouts
- Fluid typography
```

#### Layout Systems
```figma
Grid systems :
- Bootstrap (12 colonnes)
- Material Design (8dp)
- CSS Grid (flexible)
- Flexbox (1D layouts)

Spacing systems :
- 8px base unit
- Modular scale
- Golden ratio
- Consistent rhythm
```

### ♿ **Accessibilité (A11y)**

#### WCAG Guidelines
```figma
Web Content Accessibility Guidelines :
- Perceivable (images, colors, audio)
- Operable (keyboard, timing, navigation)
- Understandable (language, consistency)
- Robust (compatibility, validation)

Levels :
- A : Minimum compliance
- AA : Standard compliance
- AAA : Maximum compliance
```

#### Assistive Technologies
```figma
Outils d'assistance :
- Screen readers (NVDA, JAWS, VoiceOver)
- Keyboard navigation
- Voice control
- Screen magnifiers
- High contrast modes

Requirements :
- Semantic HTML
- ARIA labels
- Focus management
- Alternative text
- Color contrast
```

## Termes de prototypage

### 🔗 **Interactions**

#### Navigation Patterns
```figma
Types de navigation :
- **Hierarchical (arborescente)** : Structure en arbre (menu → sous-menu → page)
- **Sequential (séquentielle)** : Étapes ordonnées (panier → checkout → confirmation)
- **Associative (associative)** : Contenu lié (articles similaires, produits associés)
- **Global (universelle)** : Accès direct (search, bookmarks, shortcuts)

Mobile patterns :
- **Bottom navigation** : 3-5 onglets principaux (Home, Search, Profile)
- **Hamburger menu** : Menu caché accessible par icône (≡)
- **Slide-out drawer** : Panneau latéral coulissant
- **Tab bar** : Onglets horizontaux avec icônes et labels
- **Floating Action Button (FAB)** : Bouton d'action principale flottant
```

#### Animation Types
```figma
Transition types :
- **Instant (immédiat)** : Changement sans transition (< 100ms)
- **Dissolve (fondu)** : Transition en fondu enchaîné (200ms)
- **Smart animate (morphing)** : Animation intelligente entre éléments similaires
- **Move in (glissement)** : Entrée par glissement directionnel
- **Push (pousser)** : Pousser le contenu existant
- **Slide (diapositive)** : Transition latérale comme des slides

Timing selon Nielsen :
- **Fast** : 100-200ms (feedback immédiat)
- **Normal** : 200-300ms (mouvement naturel)
- **Slow** : 300-500ms (transition calme)
- **Perceptible minimum** : 100ms (seuil de perception humaine)
```

### 📐 **Mathématiques des animations**

#### Courbe de Bézier
```javascript
// Cubic Bézier curve for smooth animations
// ease-out: cubic-bezier(0, 0, 0.2, 1)
// ease-in: cubic-bezier(0.4, 0, 1, 1)
// ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)

const easeOut = cubicBezier(0, 0, 0.2, 1);
const easeInOut = cubicBezier(0.4, 0, 0.2, 1);

// Application : Animation de bouton
button.style.transition = 'transform 200ms cubic-bezier(0, 0, 0.2, 1)';
```

#### Frame rate et performance
```figma
60fps requirement :
- 16.67ms per frame maximum
- Hardware acceleration for transforms
- Avoid layout-triggering properties
- Use requestAnimationFrame for JS animations

Performance impact :
- CSS transforms : GPU accelerated ✅
- Opacity changes : GPU accelerated ✅
- Position changes : Layout recalculation ❌
- Box-shadow : GPU accelerated ✅
```

---

## 🧮 **Termes mathématiques du design**

### **Géométrie et proportions**

#### Golden Ratio (φ)
```figma
φ = (1 + √5) / 2 = 1.618033988749...

Applications pratiques :
- **Layout division** : 61.8% / 38.2%
- **Typography scale** : 16px → 26px → 42px
- **Image aspect ratio** : 1:1.618
- **Component spacing** : Base × φ^n

Exemple concret - Twitter :
- Card width : 500px
- Image height : 500px / 1.618 = 309px
- Text area : 500px - 309px = 191px
```

#### Modular Scale
```figma
Base = 16px (corps de texte)

Échelle 1.2 (Minor second) :
16 → 19.2 → 23 → 27.6 → 33.1 → 39.7px

Échelle 1.5 (Perfect fourth) :
16 → 24 → 36 → 54 → 81px

Échelle 1.618 (Golden ratio) :
16 → 25.9 → 41.9 → 67.8 → 109.7px

Application - Apple :
- iOS typography : Minor second scale
- macOS : Major third scale (1.25)
- WatchOS : Perfect fourth for readability
```

### **Psychophysique de la perception**

#### Loi de Fitts
```figma
T = a + b × log₂(D/W + 1)

Où :
- T = temps pour atteindre la cible
- D = distance à la cible
- W = largeur de la cible
- a, b = constantes empiriques

Application design :
- CTA buttons : Large size (W) for fast access
- Navigation : Reduce distance (D) between elements
- Touch targets : 44px minimum (optimal W)
- Error prevention : Larger targets for critical actions
```

#### Loi de Hick-Hyman
```figma
RT = a + b × log₂(n + 1)

Où :
- RT = temps de réaction
- n = nombre de choix possibles
- a, b = constantes

Application UX :
- Menu depth : Limit to 3 levels maximum
- Options : 7 ± 2 items per menu (Miller's law)
- Search : Provide shortcuts for common actions
- Progressive disclosure : Show advanced options later
```

---

## 📊 **Classification avancée des composants**

### **Atomic Design étendu**
| Niveau | Composants | Complexité | Exemples | Code | Tests |
|--------|------------|------------|----------|------|-------|
| **Quarks** | Pixels, colors, fonts | Atomique | HEX colors, font files | CSS variables | Unit tests |
| **Atoms** | Buttons, inputs, icons | Simple | Button primary | React components | Component tests |
| **Molecules** | Search bar, cards | Moyenne | Search + suggestions | Vue components | Integration tests |
| **Organisms** | Header, modals | Complexe | Complete navigation | Svelte components | E2E tests |
| **Templates** | Page layouts | Structure | Dashboard grid | Layout systems | Visual regression |
| **Pages** | User flows | Complet | Checkout process | Next.js pages | User journey tests |

### **Classification par performance**
| Catégorie | Taille bundle | Temps chargement | Usage | Exemple |
|-----------|---------------|------------------|-------|---------|
| **Critical** | < 50KB | < 1s | Above fold, essential | Navigation, CTA |
| **Important** | 50-150KB | 1-2s | Main content | Product cards, forms |
| **Secondary** | 150-500KB | 2-3s | Supporting content | Comments, related |
| **Optional** | > 500KB | > 3s | Enhancement | Analytics, ads |

### **Classification par accessibilité**
| Niveau WCAG | Contraste | Navigation | Support | Public cible |
|-------------|-----------|------------|---------|--------------|
| **A** | 3:1 | Clavier basique | Minimum | Sites personnels |
| **AA** | 4.5:1 | Clavier complet | Standard | Sites professionnels |
| **AAA** | 7:1 | Screen readers | Maximum | Sites gouvernementaux |
| **A11y+** | 10:1+ | Multi-modal | Expert | Applications critiques |

## Termes avancés

### 🚀 **Performance**

#### Core Web Vitals
```figma
Google metrics :
- LCP (Largest Contentful Paint)
- FID (First Input Delay)
- CLS (Cumulative Layout Shift)

Design impact :
- Image optimization
- Font loading
- Layout stability
- Interaction responsiveness
```

#### Bundle Optimization
```figma
Frontend performance :
- Code splitting
- Tree shaking
- Lazy loading
- Asset compression

Design considerations :
- Component efficiency
- SVG over icons
- Minimal animations
- Optimized exports
```

### 🌐 **Internationalisation**

#### RTL Support
```figma
Right-to-Left languages :
- Arabic, Hebrew
- Layout mirroring
- Text direction
- Icon flipping

Implementation :
- CSS logical properties
- Direction attribute
- Text alignment
- Navigation order
```

#### Localization
```figma
Content adaptation :
- Text expansion (German +30%)
- Cultural preferences
- Date/number formats
- Color meanings

Process :
- i18n preparation
- Translation management
- Cultural testing
- Market validation
```

## Conclusion

Ce glossaire couvre les **termes essentiels** du design UI/UX moderne. Il sert de **référence** pour communiquer efficacement avec les équipes de design et développement.

## Exercice : Créez votre glossaire personnel

**Temps estimé : 45 minutes**

1. **Identifiez** 20 termes clés de votre domaine
2. **Définissez** chaque terme avec exemples
3. **Organisez** par catégories logiques
4. **Ajoutez** des références visuelles
5. **Partagez** avec votre équipe

---

*Terminons avec la checklist pour un projet complet.*
