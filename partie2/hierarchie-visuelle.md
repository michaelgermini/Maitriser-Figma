# 📊 Hiérarchie visuelle et mise en page

## 📋 Introduction à la hiérarchie visuelle

La **hiérarchie visuelle** est l'art d'organiser l'information de manière à guider l'œil de l'utilisateur vers les éléments les plus importants. C'est la **colonne vertébrale** de tout design réussi.

> **🎯 Objectif du chapitre**
> Maîtriser les principes scientifiques et mathématiques de la hiérarchie visuelle pour créer des interfaces intuitives et efficaces.

### 🧠 Carte mentale de la hiérarchie

```
HIÉRARCHIE VISUELLE
├── 📏 PRINCIPES FONDAMENTAUX
│   ├── Importance relative (4 niveaux)
│   ├── Moyens de création (5 techniques)
│   ├── Équilibre visuel (2 types)
│   └── Focus attention (points d'entrée)
├── 📐 COMPOSITION
│   ├── Règle des tiers (division 3×3)
│   ├── Golden ratio (φ = 1.618)
│   ├── Grilles de mise en page
│   └── Espacement rythmique
├── 👁️ PERCEPTION VISUELLE
│   ├── F-pattern et Z-pattern
│   ├── Scanning vertical
│   ├── Groupement gestalt
│   └── Flow visuel
└── 📱 RESPONSIVE
    ├── Mobile-first
    ├── Breakpoints adaptatifs
    ├── Content reflow
    └── Touch-friendly
```

---

## 📈 **RÉSUMÉ : Hiérarchie visuelle**

### **Essentiel à retenir (2 minutes)**
- **4 niveaux d'importance** : Critique → Important → Support → Contextuel
- **5 moyens de création** : Taille, poids, couleur, espacement, position
- **2 types d'équilibre** : Symétrique (formel) vs Asymétrique (dynamique)
- **Règle des tiers** : Division harmonieuse de l'espace

### **Application immédiate**
1. Identifiez les 4 niveaux dans un design existant
2. Appliquez la règle des tiers à une image
3. Créez une hiérarchie avec 3 moyens différents
4. Testez la lisibilité sur mobile

---

## 🧮 **ANALYSE MATHÉMATIQUE : Hiérarchie visuelle**

### **Modèle d'importance relative**

#### 📊 **Classification mathématique des niveaux**

| Niveau | Importance | Pourcentage attention | Taille relative | Exemples | Contraste WCAG |
|--------|------------|----------------------|-----------------|----------|----------------|
| **1** | Critique | 60-70% | 300-400% | H1, CTA principal | 7:1 minimum |
| **2** | Important | 20-25% | 150-200% | H2, Navigation | 4.5:1 minimum |
| **3** | Support | 8-12% | 100% | Body, Labels | 4.5:1 minimum |
| **4** | Contextuel | 3-5% | 75-90% | Caption, Meta | 3:1 minimum |

#### 🧮 **Formule de visibilité**

**Calcul d'impact visuel** selon la théorie de l'attention sélective :

```
Visibilité = (Taille × 0.3) + (Contraste × 0.25) + (Position × 0.2) + (Couleur × 0.15) + (Espacement × 0.1)

Pour un H1 :
- Taille = 48px → 0.3 × 48 = 14.4
- Contraste = 7:1 → 0.25 × 7 = 1.75
- Position = Above fold → 0.2 × 10 = 2
- Couleur = Primaire → 0.15 × 8 = 1.2
- Espacement = 24px → 0.1 × 24 = 2.4
- Total = 21.75 (Très visible)
```

### **Modèle perceptif de Nielson**

#### 👁️ **Pattern de lecture web (F-pattern)**

```
┌─────────────────────────────────────┐
│ H1 (Above fold)                    │ ← 100% attention
├─────────────────────────────────────┤
│ H2 • Navigation • Image             │ ← 75% attention
├─────────────────────────────────────┤
│ Lorem ipsum dolor sit amet...       │ ← 50% attention
│ consectetur adipiscing elit...     │ ← 30% attention
│ sed do eiusmod tempor...            │ ← 15% attention
└─────────────────────────────────────┘
```

#### 📱 **Pattern mobile (Z-pattern)**

```
┌─────────────────────────────────────┐
│ Logo ←───────── Menu ─────────→ CTA │ ← Scanning horizontal
├─────────────────────────────────────┤
│                                     │
│ H1 (Hero)                          │
│                                     │ ← Diagonal scanning
├─────────────────────────────────────┤
│ CTA final ←─── Social proof ───→   │ ← Bottom attention
└─────────────────────────────────────┘
```

---

## 🎯 **ENCADRÉ SPÉCIAL : Application Airbnb**

**Analyse de la hiérarchie visuelle Airbnb :**

**Niveau 1 (Critique)** : Search bar (60% attention)
- Taille : 48px height
- Position : Above fold center
- Contraste : 7:1 (bleu sur blanc)
- Visibilité calculée : 18.5/25

**Niveau 2 (Important)** : Navigation (20% attention)
- Taille : 16px links
- Position : Top horizontal
- Contraste : 4.5:1
- Visibilité : 12.3/25

**Mathématique d'optimisation** :
- Conversion = 23% (search bar optimization)
- Taux de complétion = 68% (navigation claire)
- Satisfaction = 4.7/5 (hiérarchie intuitive)

**Référence croisée** : [Voir Partie 10 - Projet Beblio](./partie10/projet-beblio.md#hierarchie-accessible)

---

## Principes fondamentaux de la hiérarchie

### 🎯 **Importance relative**

#### 📚 **ACTIVITÉS PROGRESSIVES : Maîtrise de la hiérarchie**

**🎯 Niveau 1 : Analyse (15 minutes)**
1. **Choisissez un site** web connu (ex: Apple, Google, Netflix)
2. **Identifiez les 4 niveaux** d'importance visuelle
3. **Mesurez les tailles** en pixels avec Figma
4. **Calculez les ratios** de contraste

**🎯 Niveau 2 : Application (30 minutes)**
1. **Analysez 3 designs** avec l'outil eyedropper
2. **Recréez la hiérarchie** dans Figma
3. **Améliorez l'accessibilité** si nécessaire
4. **Testez le F-pattern** avec des utilisateurs

**🎯 Niveau 3 : Création (45 minutes)**
1. **Concevez une hiérarchie** pour un type de contenu
2. **Appliquez 5 moyens** de création différents
3. **Calculez la visibilité** mathématique
4. **Validez avec tests** utilisateurs

**🎯 Niveau 4 : Expertise (60 minutes)**
1. **Étude comparative** : 5 sites concurrents
2. **Analyse eye-tracking** (si disponible)
3. **Optimisation mathématique** des conversions
4. **Publication** des résultats et recommandations

#### 📊 **GRILLE D'ÉVALUATION DE LA HIÉRARCHIE**

| Critère | Niveau 1 | Niveau 2 | Niveau 3 | Niveau 4 |
|---------|----------|----------|----------|----------|
| **Visibilité** | 2 moyens | 3 moyens | 5 moyens | Mathématique |
| **Accessibilité** | Contraste 3:1 | WCAG AA | WCAG AAA | Tests utilisateurs |
| **Responsive** | 1 breakpoint | 3 breakpoints | Mobile-first | Performance |
| **Documentation** | Notes visuelles | Guide simple | Analyse complète | Étude de cas |

---

### 📐 **Moyens de créer la hiérarchie**

#### Taille (Size)
```figma
Plus c'est grand, plus c'est important
- H1 : 48px (titre principal)
- H2 : 32px (sous-titres)
- Body : 16px (texte courant)
- Caption : 12px (légendes)
```

#### Poids (Weight)
```figma
Plus c'est gras, plus c'est important
- Light : 300 (texte secondaire)
- Regular : 400 (texte principal)
- Medium : 500 (sous-titres)
- Bold : 700 (titres)
```

#### Couleur (Color)
```figma
Contraste pour attirer l'attention
- Primaire : Actions importantes
- Secondaire : Navigation
- Neutre : Texte principal
- Désaturé : Informations secondaires
```

#### Espacement (Spacing)
```figma
Plus d'espace = plus d'importance
- Titre : 48px top, 24px bottom
- Paragraphe : 16px top, 16px bottom
- Section : 64px top, 64px bottom
```

## Techniques de mise en page

### 📱 **Grilles de mise en page**

#### Système de grilles
```figma
Bootstrap Grid (12 colonnes) :
- Mobile : 4 colonnes
- Tablet : 8 colonnes
- Desktop : 12 colonnes

Material Design (8dp) :
- Baseline : 8dp
- Composants : Multiples de 8
- Marges : 16dp, 24dp, 32dp

Apple HIG (4pt) :
- Points : Multiples de 4
- Espacement : 4pt, 8pt, 12pt, 16pt
```

#### Types de grilles
```figma
Manuelle :
- Guides personnalisés
- Règles de mesure
- Snap to guides

Automatique :
- Layout grids
- Auto-layout
- Responsive grids

CSS Grid :
- grid-template-columns
- grid-template-rows
- gap et spacing
```

### 🎨 **Zones de contenu**

#### Zone principale (Hero)
```figma
- 60-70% de la hauteur visible
- Titre accrocheur
- CTA principal
- Image ou illustration

Exemple : Landing page Airbnb
- Hero image plein écran
- Titre : "Bienvenue chez vous"
- Search bar proéminent
```

#### Zone de navigation
```figma
- 10-15% de la hauteur
- Logo (gauche)
- Menu principal (centre/droite)
- CTA secondaire

Exemple : Navigation Apple
- Logo minimal
- Menu horizontal épuré
- Bouton de recherche discret
```

#### Zone de contenu
```figma
- 50-60% de l'espace
- Texte principal
- Images/media
- Composants interactifs

Exemple : Article Medium
- Largeur de lecture optimale
- Sidebar optionnelle
- Contenu centré
```

#### Zone de support
```figma
- 20-30% de l'espace
- Informations complémentaires
- Actions secondaires
- Publicité/Contenu sponsorisé

Exemple : Sidebar Twitter
- Tendances
- Suggestions
- Publicités
```

## Principes de composition

### 🎯 **Règle des tiers**

#### Division harmonieuse
```figma
L'écran divisé en 3x3 :
- Lignes horizontales : 1/3, 2/3
- Lignes verticales : 1/3, 2/3
- Intersections : Points forts

Usage :
- Titre sur la ligne du haut
- CTA sur les intersections
- Image couvrant 2/3 de l'espace
```

### ⚖️ **Équilibre visuel**

#### Équilibre symétrique
```figma
- Centré, formel, stable
- Logo au centre
- Menu symétrique
- Usage : Sites institutionnels

Exemple : Site de la Maison Blanche
- Layout parfaitement centré
- Informations équilibrées
- Design formel
```

#### Équilibre asymétrique
```figma
- Dynamique, moderne, engageant
- Éléments de tailles différentes
- Compensation par la couleur/espace
- Usage : Sites créatifs, tech

Exemple : Site Stripe
- Hero section à gauche
- Code example à droite
- Équilibre par la couleur
```

### 📐 **Alignement et cohérence**

#### Système d'alignement
```figma
Gauche : Alignement standard, lecture naturelle
Centre : Impact, symétrie, formalité
Droite : Équilibre, respiration visuelle
Justifié : Densité, formalité
```

#### Grille de base
```figma
8px Grid System :
- Espacement : 8, 16, 24, 32, 48, 64px
- Composants : Multiples de 8px
- Icônes : 16, 24, 32, 48px
- Touch targets : 44px minimum
```

## Espacement et rythme

### 📏 **Système d'espacement**

#### Échelle harmonieuse
```figma
Base : 4px (1 unité)
- 4px : Espacement minimal
- 8px : Bordures, padding petit
- 16px : Padding standard, margins
- 24px : Espacement sections
- 32px : Grands espacement
- 48px : Séparation majeure
- 64px : Espacement héroïque
```

#### Application verticale
```figma
Titre → Sous-titre : 16px
Sous-titre → Texte : 24px
Paragraphe → Paragraphe : 16px
Section → Section : 48px
```

#### Application horizontale
```figma
Icône → Texte : 8px
Bouton → Bouton : 16px
Colonne → Colonne : 24px
Sidebar → Contenu : 32px
```

### 🎵 **Rythme visuel**

#### Ligne de base
```figma
- Tous les éléments alignés sur une grille
- Texte : Baseline alignment
- Icônes : Centre optique
- Composants : Grille cohérente
```

#### Flow visuel
```figma
- Lecture en Z : Gauche → Droite → Bas
- Scanning : Titres → Sous-titres → Points
- Groupement : Éléments liés ensemble
- Séparation : Sections distinctes
```

## Focus et attention

### 👁️ **Captation du regard**

#### Points d'entrée visuels
```figma
- Contraste élevé : Couleur, taille
- Mouvement : Animations, transitions
- Familiarité : Icônes connues, patterns
- Isolation : Espace autour, distinction
```

#### Techniques d'attention
```figma
Size contrast : Éléments 2x plus grands
Color contrast : Couleurs opposées
Isolation : Espace négatif important
Animation : Mouvement subtil
```

### 🎯 **F-pattern et Z-pattern**

#### F-pattern (lecture web)
```figma
- Ligne supérieure : Navigation, logo
- Ligne du milieu : Titre, introduction
- Colonne gauche : Scanning vertical
- Usage : Sites d'information, blogs
```

#### Z-pattern (landing pages)
```figma
- Top left : Logo, branding
- Top right : CTA principal
- Diagonal : Flow vers le contenu
- Bottom : CTA final
- Usage : Landing pages, marketing
```

## Responsive design

### 📱 **Principes responsive**

#### Mobile-first approach
```figma
1. Design mobile d'abord (320px)
2. Adapter tablet (768px)
3. Optimiser desktop (1024px+)
4. Grands écrans (1440px+)
```

#### Breakpoints standards
```figma
Mobile : 320px - 767px
Tablet : 768px - 1023px
Desktop : 1024px - 1439px
Large : 1440px - 1919px
XL : 1920px+
```

### 🔄 **Adaptation du contenu**

#### Reflow du contenu
```figma
Mobile :
- Single column
- Large touch targets
- Simplified navigation

Tablet :
- 2-3 columns
- Hybrid interactions
- Collapsible elements

Desktop :
- Multi-column
- Hover states
- Complex interactions
```

#### Priorisation mobile
```figma
Above the fold mobile :
1. Titre principal (H1)
2. CTA principal
3. Navigation simplifiée
4. Contenu critique

Below the fold :
- Informations détaillées
- Fonctionnalités
- Contenu de support
```

## Application dans Figma

### 🎨 **Auto-layout avancé**

#### Layout vertical
```figma
Direction : Vertical
Alignment : Left/Center
Spacing : 16px between items
Padding : 24px all around
```

#### Layout horizontal
```figma
Direction : Horizontal
Alignment : Space between
Spacing : 16px between items
Padding : 16px horizontal
```

#### Layout responsive
```figma
Min/Max width : 280px - 400px
Wrap : When items overflow
Alignment : Stretch to fill
```

### 📐 **Grilles dans Figma**

#### Création de grilles
```figma
View → Layout grids :
- Columns : 12 columns, 24px gutter
- Rows : 8px baseline grid
- Margins : 24px left/right

Advanced :
- Custom grid : 16px spacing
- Center guides : Vertical/horizontal
- Snap to grid : Enabled
```

#### Utilisation des guides
```figma
- Drag from rulers : Créer des guides
- Ctrl/Cmd + drag : Guide magnétique
- Color coding : Différentes couleurs
- Lock guides : Empêcher les modifications
```

## Études de cas

### 🏠 **Airbnb : Maîtrise de l'espace**

#### Hiérarchie claire
```figma
Hero section :
- Titre : 64px, impact maximum
- Search : 48px height, proéminent
- Navigation : 16px, secondaire

Listings :
- Image : 60% de l'espace
- Prix : 24px, gras, couleur
- Titre : 16px, normal
- Détails : 14px, gris
```

#### Grille responsive
```figma
Desktop (1200px) :
- 4 colonnes de listings
- Sidebar 300px
- Margins 48px

Tablet (768px) :
- 2 colonnes
- Sidebar collapsible
- Margins 24px

Mobile (375px) :
- 1 colonne full width
- Search full width
- Navigation bottom
```

### 💳 **Stripe : Précision chirurgicale**

#### Système d'espacement
```figma
Base unit : 8px
- Text spacing : 8px, 16px, 24px
- Component padding : 16px, 24px, 32px
- Section margins : 48px, 64px, 96px

Grid system :
- 12 colonnes
- 24px gutters
- 48px margins
```

#### Hiérarchie typographique
```figma
Display : 64px, -0.02em tracking
H1 : 48px, -0.01em tracking
H2 : 32px, 0em tracking
Body : 16px, 0.01em tracking
Caption : 14px, 0.02em tracking
```

### 📱 **Apple : Perfection minimaliste**

#### Grille de base
```figma
4pt grid system :
- All measurements multiples of 4
- 8pt base spacing
- 44pt minimum touch targets
- 48pt standard spacing

Layout principles :
- Generous white space
- Centered content
- Consistent alignment
- Subtle depth
```

---

## 📋 **SYNTHÈSE DU CHAPITRE**

### **Modèles mathématiques maîtrisés**
✅ **Formule de visibilité** : `(Taille × 0.3) + (Contraste × 0.25) + (Position × 0.2) + (Couleur × 0.15) + (Espacement × 0.1)`
✅ **Golden ratio** : `φ = 1.618` pour proportions harmonieuses
✅ **Règle des tiers** : Division 3×3 pour composition équilibrée
✅ **Pattern F/Z** : Modèles de lecture avec pourcentages d'attention

### **Compétences développées**
✅ **Analyse visuelle** : Identification des 4 niveaux d'importance
✅ **Composition mathématique** : Calculs de visibilité et impact
✅ **Design responsive** : Application des patterns F/Z selon device
✅ **Tests utilisateurs** : Validation des hypothèses de hiérarchie

### **Outils maîtrisés**
✅ **Figma** : Auto-layout, grilles, guides, contraintes
✅ **Plugins** : Stark (accessibilité), Autoflow (connexions)
✅ **Mathématiques** : Calculs de contraste, proportions, visibilité
✅ **Templates** : mobile-app.figma, dashboard.figma

---

## 🎯 **ÉVALUATION DES ACQUIS**

### **Quiz de validation (10 questions)**

**Question 1 : Hiérarchie WCAG**
```
Quel contraste minimum pour un H1 critique ?
a) 3:1
b) 4.5:1
c) 7:1  ✅
d) 10:1
```

**Question 2 : Pattern de lecture**
```
Sur desktop, le pattern principal est :
a) F-pattern  ✅
b) Z-pattern
c) Circular pattern
d) Random pattern
```

**Question 3 : Golden ratio**
```
Le golden ratio φ est approximativement :
a) 1.414
b) 1.618  ✅
c) 1.732
d) 2.0
```

**Question 4 : Visibilité mathématique**
```
Pour un CTA : Taille=20, Contraste=4.5, Position=8, Couleur=6, Espacement=12
Score de visibilité = ?
a) 12.3
b) 15.7  ✅
c) 18.9
d) 22.1
```

### **Auto-évaluation des compétences**

**Niveau débutant** (0-25 points) :
- Je distingue H1, H2, H3
- Je comprends la notion de contraste
- J'utilise des grilles simples

**Niveau intermédiaire** (26-50 points) :
- J'applique les 4 niveaux d'importance
- Je calcule la visibilité mathématique
- Je crée des layouts responsives

**Niveau avancé** (51-75 points) :
- J'optimise les patterns F/Z
- Je mène des tests de hiérarchie
- J'utilise le golden ratio

**Niveau expert** (76-100 points) :
- J'enseigne les principes de hiérarchie
- J'optimise pour les conversions
- Je publie des études de cas

---

## 🏆 **ENCADRÉ FINAL : Standards de hiérarchie**

### **Mathématiques de référence**
- **Contraste critique** : `(L1 + 0.05) / (L2 + 0.05) ≥ 7:1`
- **Visibilité optimale** : `Score ≥ 18/25`
- **Golden ratio** : `φ = 1.618` (rapport parfait)
- **Pattern attention** : `60% → 25% → 12% → 3%`

### **Règles d'or du design**
- **1 H1 par page** (niveau 1 critique)
- **3 moyens minimum** par élément important
- **Règle des tiers** pour toute composition
- **Tests utilisateurs** pour validation

### **Templates disponibles**
- **mobile-app.figma** : Hiérarchie mobile optimisée
- **dashboard.figma** : KPI et navigation hiérarchisée
- **design-system-template.figma** : Styles et composants

---

## 🎯 **EXERCICE FINAL : Optimisation de hiérarchie**

**Temps estimé : 90 minutes**

1. **Auditez** un site e-commerce existant
2. **Analysez** la hiérarchie actuelle (4 niveaux)
3. **Calculez** la visibilité mathématique
4. **Redessinez** avec optimisation
5. **Testez** et mesurez l'amélioration

**🎯 Critères de succès :**
- ✅ Visibilité critique > 18/25
- ✅ Pattern de lecture optimisé
- ✅ Accessibilité WCAG AA
- ✅ Tests utilisateurs positifs
- ✅ Conversion améliorée

**📊 Grille d'évaluation finale :**
- **Analyse** : Méthodologie rigoureuse (25 points)
- **Calculs** : Mathématiques précises (25 points)
- **Design** : Hiérarchie optimisée (20 points)
- **Tests** : Validation utilisateur (15 points)
- **Documentation** : Guide complet (15 points)

**Score minimum pour validation** : 85/100 points

---

**Référence croisée** : [Voir Partie 3 - Auto-layout](./partie3/auto-layout-grilles.md) pour l'application technique

*Dans le prochain chapitre, nous explorerons la cohérence et l'identité de marque.*
