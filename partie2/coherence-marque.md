# Cohérence et identité de marque

## L'importance de la cohérence

La **cohérence** est la clé d'une expérience utilisateur réussie. Elle crée la **confiance**, facilite la **navigation** et renforce l'**identité de marque**.

## Système de design : La base de la cohérence

### 🎯 **Qu'est-ce qu'un système de design ?**

#### Définition
```figma
Un système de design est un ensemble cohérent de composants, règles et principes qui guident la création d'expériences digitales harmonieuses.

Éléments d'un design system :
- Palette de couleurs
- Typographie
- Composants UI
- Icônes
- Espacement
- Animations
- Patterns d'interaction
```

#### Avantages
```figma
Pour les utilisateurs :
- Reconnaissance instantanée
- Navigation intuitive
- Confiance et familiarité

Pour les équipes :
- Développement accéléré
- Maintenance simplifiée
- Cohérence garantie
- Formation facilitée
```

### 📚 **Bibliothèques et assets**

#### Organisation Figma
```figma
📁 Structure recommandée :
├── 🎨 Colors (Styles de couleurs)
├── 📝 Typography (Styles de texte)
├── 🔗 Components (Composants UI)
├── 🎯 Icons (Bibliothèque d'icônes)
├── 📐 Spacing (Guide d'espacement)
└── 📱 Templates (Modèles de pages)
```

#### Gestion des assets
```figma
Team Library :
- Styles globaux
- Composants partagés
- Assets synchronisés

Local Library :
- Styles de projet
- Composants spécifiques
- Ressources temporaires
```

## Identité de marque (Brand Identity)

### 🎨 **Éléments visuels de marque**

#### Logo et variations
```figma
Logo principal :
- Format vectoriel (SVG)
- Versions : Color, Monochrome, Reverse
- Tailles : 16px, 24px, 32px, 48px, 64px

Usage :
- Header : Version complète
- Footer : Version compacte
- Favicons : Version simplifiée
```

#### Palette de marque
```figma
Couleurs primaires :
- Primary : #FF6B35 (Orange principal)
- Secondary : #2EC4B6 (Teal d'accent)

Couleurs fonctionnelles :
- Success : #10B981
- Warning : #F59E0B
- Error : #EF4444

Neutres :
- White : #FFFFFF
- Gray 50-900 : Dégradé complet
```

#### Typographie de marque
```figma
Police principale : Inter
- Display : 64px, Bold
- H1 : 48px, Bold
- H2 : 32px, SemiBold
- Body : 16px, Regular
- Caption : 14px, Medium

Police secondaire : Playfair Display
- Headlines spéciales
- Citations importantes
- Branding élégant
```

### 📏 **Règles de marque**

#### Espacement cohérent
```figma
Unité de base : 8px
- Composants : 8, 16, 24, 32, 48px
- Marges : 16, 24, 48, 64px
- Padding : 12, 16, 24, 32px

Grille de référence :
- 4 colonnes mobile
- 8 colonnes tablet
- 12 colonnes desktop
```

#### Principes d'application
```figma
Clarté : Information accessible immédiatement
Cohérence : Même approche partout
Simplicité : Interface épurée
Familiarité : Patterns reconnus
```

## Composants UI réutilisables

### 🔘 **Boutons (Buttons)**

#### Hiérarchie des boutons
```figma
Primary Button :
- Background : Primary color
- Text : White
- Size : 44px height minimum
- Usage : Actions principales

Secondary Button :
- Background : Transparent
- Border : Primary color
- Text : Primary color
- Usage : Actions secondaires

Tertiary Button :
- Background : Gray 100
- Text : Gray 900
- Usage : Actions tertiaires
```

#### États des boutons
```figma
Normal : Style de base
Hover : Feedback visuel (opacité, élévation)
Focus : Outline visible (accessibilité)
Active : Pression (échelle, position)
Disabled : Opacité réduite, curseur not-allowed
Loading : Spinner + texte modifié
```

### 📋 **Formulaires (Forms)**

#### Éléments de formulaire
```figma
Input Field :
- Height : 44px minimum
- Border : 1px solid
- Border-radius : 8px
- Padding : 12px 16px
- States : Normal, Focus, Error, Success

Label :
- Position : Above field
- Typography : Caption, Medium
- Color : Gray 700
- Required : Asterisk rouge

Help Text :
- Position : Below field
- Typography : Small
- Color : Gray 500
- Usage : Instructions, validation
```

#### Patterns de formulaire
```figma
Vertical Stack :
- Labels au-dessus des champs
- Full width fields
- 16px spacing entre éléments

Inline Forms :
- Labels à côté des champs
- Compact layout
- Mobile responsive

Multi-step Forms :
- Progress indicator
- Validation par étape
- Navigation avant/arrière
```

### 🧭 **Navigation (Navigation)**

#### Types de navigation
```figma
Top Navigation :
- Logo (gauche)
- Menu items (centre)
- User menu/CTA (droite)
- Sticky sur scroll

Side Navigation :
- Vertical menu (gauche)
- Collapsible sur mobile
- Icons + labels
- Sub-navigation support

Bottom Navigation :
- Mobile-first
- 3-5 onglets principaux
- Icons + labels
- Touch-friendly
```

#### États de navigation
```figma
Active : Couleur primaire, background
Hover : Opacité 80%, élévation
Selected : Gras, couleur accent
Disabled : Opacité 30%, cursor not-allowed
```

## Icônes et illustrations

### 🎯 **Système d'icônes**

#### Cohérence iconographique
```figma
Style : Outline/Filled
Taille : 16, 20, 24, 32px
Couleur : Adaptative (theme-aware)
Usage : Contextuel et intentionnel

Catégories :
- Actions : Edit, Delete, Save
- Navigation : Home, Back, Next
- Status : Success, Error, Warning
- Objects : User, Document, Image
```

#### Règles d'usage
```figma
Positionnement :
- 8px de padding minimum
- Alignement optique au centre
- 44px touch target minimum

Association :
- Label explicatif si ambigu
- Tooltip sur hover
- Consistent naming
```

### 🎨 **Illustrations et visuels**

#### Style d'illustration
```figma
Caractère : Amical, professionnel, moderne
Palette : Limitée aux couleurs de marque
Complexité : Simple, compréhensible
Usage : Décoratif, explicatif, émotionnel

Types :
- Hero illustrations
- Empty states
- Onboarding flows
- Error pages
- Success celebrations
```

#### Production d'illustrations
```figma
Outils :
- Adobe Illustrator (vectoriel)
- Figma (prototypes)
- Procreate (digital painting)
- Plugins : Blobmaker, Get Waves

Workflow :
- Sketch initial
- Vector refinement
- Color application
- Animation (si nécessaire)
```

## Patterns d'interaction

### 🖱️ **États interactifs**

#### Modèle d'états
```figma
Default : État de repos
Hover : Feedback au survol
Focus : Accessibilité (tab navigation)
Active : Action en cours
Visited : État après interaction
Disabled : Non disponible
Loading : Process en cours
```

#### Transitions fluides
```figma
Durée : 150-300ms
Easing : Ease-out (décélération)
Propriétés : Opacité, échelle, position
Consistency : Même timing partout
```

### ✨ **Micro-interactions**

#### Types de feedback
```figma
Visual : Changement de couleur, icône
Tactile : Vibration (mobile)
Audio : Son de confirmation
Animation : Mouvement fluide

Exemples :
- Button press : Scale down + up
- Form validation : Green checkmark
- Loading : Pulse animation
- Success : Checkmark + confetti
```

#### Timing des animations
```figma
Instant : < 100ms (feedback immédiat)
Fast : 100-200ms (mouvement rapide)
Normal : 200-300ms (mouvement naturel)
Slow : 300-500ms (transition calme)
```

## Documentation et guidelines

### 📚 **Guide de style**

#### Structure du guide
```figma
Introduction :
- Vue d'ensemble
- Principes fondamentaux
- Comment utiliser le guide

Design Tokens :
- Couleurs (hex, usage)
- Typographie (fonts, sizes)
- Espacement (scale)
- Animations (timing, easing)

Components :
- Description
- Usage
- Variants
- Code snippets

Resources :
- Assets download
- Figma libraries
- Best practices
```

#### Outils de documentation
```figma
Figma :
- Pages dédiées
- Interactive prototypes
- Comments and annotations

Notion :
- Structured database
- Searchable content
- Team collaboration

Storybook :
- Component library
- Interactive examples
- Code documentation
```

### 🔄 **Maintenance et évolution**

#### Process de mise à jour
```figma
Proposition :
- Identification du besoin
- Design exploration
- User testing
- Team review

Validation :
- Stakeholder approval
- Technical feasibility
- Accessibility compliance
- Performance impact

Implémentation :
- Update design system
- Communicate changes
- Train team members
- Monitor usage
```

#### Versioning
```figma
Semantic versioning :
- Major : Breaking changes
- Minor : New features
- Patch : Bug fixes

Changelog :
- What changed
- Why it changed
- Migration guide
- Examples before/after
```

## Études de cas

### 🎨 **Design System Atlassian**

#### Philosophie
```figma
"Design systems should be like Lego blocks - flexible, reusable, and fun to work with."

Éléments :
- 8 marques, 1 système unifié
- 100+ composants
- 200+ tokens de design
- Guidelines détaillées

Impact :
- 60% réduction du temps de design
- Cohérence cross-product
- Developer experience améliorée
```

### 💙 **Material Design (Google)**

#### Principes
```figma
Material is the metaphor :
- Inspired by paper and ink
- Tactile surfaces
- Natural motion
- Adaptive design

Foundation :
- Design tokens (color, typography)
- Component library
- Layout system (responsive grid)
- Motion system (transitions)

Évolution :
- Material Design 3.0
- Dynamic color
- New component shapes
- Enhanced accessibility
```

### 🔵 **Carbon Design System (IBM)**

#### Approche
```figma
"Carbon is a design system built by IBM for IBM products and experiences."

Structure :
- Principles : Clarity, Consistency, Control
- Foundations : Color, Typography, Spacing
- Components : 40+ UI components
- Patterns : Common use cases
- Resources : Tools and templates

Focus :
- Enterprise software
- Complex workflows
- Data visualization
- Accessibility first
```

## Application dans Figma

### 🎨 **Création de styles cohérents**

#### Styles de couleurs
```figma
1. Assets panel → Colors
2. Create style (+) pour chaque couleur
3. Naming convention : Primary/500, Gray/100
4. Apply to all matching elements
5. Documentation : Usage guidelines
```

#### Styles de texte
```figma
1. Sélectionnez le texte formaté
2. Text panel → Create style (+)
3. Hiérarchie : H1, H2, Body, Caption
4. Properties : Font, size, weight, spacing
5. Global application
```

### 🧩 **Composants avancés**

#### Variants et propriétés
```figma
Button component :
- Variants : Primary, Secondary, Tertiary
- States : Default, Hover, Focus, Disabled
- Sizes : Small, Medium, Large
- Icons : Left, Right, None

Interactive states :
- Hover : 10% opacity change
- Focus : 2px blue outline
- Active : 5% scale down
- Disabled : 50% opacity
```

#### Auto-layout intelligent
```figma
Container auto-layout :
- Direction : Horizontal
- Alignment : Center
- Spacing : 16px between items
- Padding : 16px all around

Responsive behavior :
- Min width : 280px
- Max width : 100%
- Overflow : Wrap to next line
```

## Conclusion

La cohérence n'est pas une contrainte créative, mais une **liberté organisée**. Un système de design bien conçu amplifie la créativité tout en garantissant une qualité constante.

> **Rappel :** La cohérence est un investissement qui paye à long terme. Commencez petit, soyez rigoureux, et faites évoluer votre système avec votre produit.

## Exercice : Créez votre design system

**Temps estimé : 120 minutes**

1. **Définissez** les principes de votre marque
2. **Créez** une palette de couleurs cohérente
3. **Établissez** une hiérarchie typographique
4. **Construisez** 5 composants UI essentiels
5. **Documentez** votre système avec des guidelines

**Bonus :**
- ✅ Création d'une team library Figma
- ✅ Tests d'accessibilité complets
- ✅ Documentation interactive
- ✅ Exemples d'usage variés
- ✅ Plan de maintenance

---

*Dans le prochain chapitre, nous explorerons l'accessibilité et l'inclusion dans le design.*
