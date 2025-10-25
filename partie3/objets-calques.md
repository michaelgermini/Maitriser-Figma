# Gestion des objets et calques

## Introduction à la gestion des calques

La **gestion des calques** est au cœur de Figma. Comprendre comment organiser, manipuler et optimiser les calques est essentiel pour créer des designs efficaces et maintenables.

## Structure des calques

### 📚 **Hiérarchie des calques**

#### Types de calques
```figma
Frames (bleu) :
- Conteneurs de pages
- Équivalent des pages web
- Support du responsive design
- Prototypage principal

Groups (violet) :
- Regroupement logique
- Pas de layout properties
- Performance optimisée
- Organisation visuelle

Components (vert) :
- Éléments réutilisables
- Master component + instances
- Variants et properties
- Override capabilities

Text (rose) :
- Calques texte
- Font properties
- Auto-resize options
- Text styles

Shapes (rouge) :
- Vector shapes
- Boolean operations
- Corner radius
- Fill and stroke

Images (violet) :
- Raster images
- Vector masks
- Filters and effects
- Export optimization
```

### 🎯 **Organisation optimale**

#### Nommage convention
```figma
Composants :
- Button/Primary/Default
- Card/Product/Regular
- Input/Text/Default

États :
- Button/Primary/Hover
- Modal/Overlay/Open
- Navigation/Mobile/Expanded

Tailles :
- Icon/Small (16px)
- Avatar/Medium (32px)
- Button/Large (48px)
```

#### Structure projet
```figma
📁 Pages organisées :
├── 🏠 Cover (Présentation)
├── 💻 Desktop (Version bureau)
├── 📱 Mobile (Version mobile)
├── 🧩 Components (Bibliothèque)
├── 📐 Layouts (Templates)
└── 📋 Assets (Ressources)

📁 Calques structurés :
├── 🔒 Header (verrouillé)
├── 🧭 Navigation
├── 📄 Main Content
├── 🎯 Call-to-Action
└── 🔒 Footer (verrouillé)
```

## Manipulation des objets

### 🖱️ **Outils de sélection**

#### Sélection précise
```figma
Clic simple : Sélection d'un calque
Shift + Clic : Sélection multiple
Ctrl/Cmd + Clic : Sélection dans la hiérarchie
Double-clic : Édition directe
Alt + Clic : Sélection par contour
```

#### Sélection par propriétés
```figma
Calques panel :
- Type filtering : Frames, Components, Text
- Visibility : Show/Hide layers
- Lock status : Locked/Unlocked
- Component status : Master/Instance

Search functionality :
- Ctrl/Cmd + / : Recherche globale
- Type filtering : Nom, type, propriétés
- Navigation : Flèches haut/bas
```

### 📐 **Transformations**

#### Position et taille
```figma
Properties panel :
- X, Y : Position absolue
- W, H : Dimensions
- Rotation : Angle en degrés
- Corner radius : Arrondi des coins

Raccourcis :
- H : Flip horizontal
- V : Flip vertical
- Ctrl/Cmd + Shift + K : Scale proportionnel
- Alt + Drag : Duplication par glissement
```

#### Alignement et distribution
```figma
Align objects :
- Left, Center, Right (horizontal)
- Top, Middle, Bottom (vertical)
- Ctrl/Cmd + Shift + L/C/R/T/M/B

Distribute objects :
- Horizontal spacing
- Vertical spacing
- Equal width/height
- Ctrl/Cmd + Shift + H/V/W/H
```

### 🎨 **Propriétés visuelles**

#### Fill (remplissage)
```figma
Types de remplissage :
- Solid color : Couleur unie
- Linear gradient : Dégradé linéaire
- Radial gradient : Dégradé radial
- Image : Image de fond
- Video : Vidéo de fond (avancé)

Options avancées :
- Opacity : Transparence (0-100%)
- Blend mode : Modes de fusion
- Advanced color : Color picker étendu
```

#### Stroke (contour)
```figma
Propriétés :
- Weight : Épaisseur (1-100px)
- Style : Solid, Dashed, Dotted
- Position : Inside, Center, Outside
- Cap : Butt, Round, Square
- Join : Miter, Bevel, Round

Applications :
- Bordures : 1-2px, solid
- Séparateurs : 1px, dashed
- Accents : 2-4px, colored
```

#### Effects (effets)
```figma
Drop shadow :
- X, Y offset
- Blur radius
- Color et opacity
- Spread (extension)

Inner shadow :
- Ombre intérieure
- Effet de profondeur

Layer blur :
- Gaussian blur
- Background blur
- Motion blur

Background blur :
- Flou d'arrière-plan
- Effet de profondeur de champ
```

## Groupement et organisation

### 📦 **Groupement efficace**

#### Création de groupes
```figma
Raccourcis :
- Ctrl/Cmd + G : Grouper sélection
- Ctrl/Cmd + Shift + G : Dégrouper
- Right-click → Group selection
- Drag selection → Layers panel

Nommage automatique :
- Group 1, Group 2, etc.
- Renommage : F2 ou double-clic
```

#### Groupes logiques
```figma
Par fonction :
- Navigation items
- Form elements
- Content blocks

Par proximité :
- Header elements
- Footer links
- Sidebar components

Par état :
- Loading states
- Error messages
- Success feedback
```

### 🔒 **Verrouillage et masquage**

#### Contrôle de l'édition
```figma
Lock layers :
- Right-click → Lock/Unlock
- Padlock icon in layers panel
- Prevents accidental editing

Hide layers :
- Right-click → Hide/Show
- Eye icon in layers panel
- Working with complex designs

Lock/Unlock all :
- Lock icon in toolbar
- Temporary editing prevention
- Presentation mode
```

## Calques avancés

### 🖼️ **Masques et clipping**

#### Vector masks
```figma
Création :
1. Place object above background
2. Right-click → Use as mask
3. Or : Ctrl/Cmd + Alt + M

Applications :
- Profile avatars (circular mask)
- Hero images (custom shapes)
- Icon backgrounds
- Content containers
```

#### Boolean operations
```figma
Union : Combine shapes
Subtract : Remove overlapping areas
Intersect : Keep overlapping areas
Exclude : Remove overlapping, keep others

Usage :
- Complex icons
- Custom illustrations
- Logo design
- Background patterns
```

### 🎯 **Smart selection**

#### Sélection par type
```figma
Select all with same :
- Fill color
- Stroke properties
- Effect type
- Font properties

Select layers :
- Same component type
- Same instance
- Same style
- Same opacity
```

#### Sélection contextuelle
```figma
Deep selection :
- Alt + Click : Select through layers
- Ctrl/Cmd + Click : Add to selection
- Shift + Click : Range selection

Selection bounds :
- Show selection bounds
- Resize from center
- Maintain aspect ratio
```

## Performance et optimisation

### ⚡ **Optimisation des calques**

#### Flatten et simplification
```figma
Flatten selection :
- Right-click → Flatten
- Combine multiple shapes
- Reduce layer count

Simplify paths :
- Object → Flatten paths
- Reduce anchor points
- Optimize for performance

Remove hidden layers :
- Select hidden layers
- Delete key
- Clean up unused assets
```

#### Component optimization
```figma
Detach unused instances :
- Right-click → Detach instance
- Remove from component library
- Clean up asset panel

Optimize component structure :
- Nested components
- Variant organization
- Property simplification
```

### 📊 **Gestion de la complexité**

#### Layer count management
```figma
Recommandations :
- < 100 layers per frame (optimal)
- < 50 layers per component
- Logical grouping
- Component abstraction

Performance indicators :
- Frame rendering time
- Memory usage
- Export file size
```

## Export et assets

### 📤 **Export d'éléments**

#### Export settings
```figma
Export panel :
- Format : PNG, JPG, SVG, PDF
- Scale : 1x, 2x, 3x (retina)
- Suffix : @2x, @3x
- Background : Transparent, White

Bulk export :
- Select multiple layers
- Set export settings
- Export all at once
```

#### Asset optimization
```figma
SVG optimization :
- Minify during export
- Remove unnecessary metadata
- Optimize path data

PNG optimization :
- Appropriate quality (80-90%)
- Reduce color palette
- Crop transparent areas

Batch processing :
- Export multiple sizes
- Multiple formats
- Organized folder structure
```

### 🔗 **Asset management**

#### Asset libraries
```figma
Team library :
- Shared assets
- Version control
- Usage tracking
- Update notifications

Local assets :
- Project-specific resources
- Temporary assets
- Draft components

External libraries :
- Icon libraries (Iconify)
- Illustration packs
- Brand assets
```

## Raccourcis avancés

### ⌨️ **Productivité clavier**

#### Navigation rapide
```figma
Layers panel :
- ↑↓ : Navigate layers
- ←→ : Expand/collapse groups
- Space : Hand tool
- Ctrl/Cmd + Click : Select layer

Canvas navigation :
- Tab : Next layer
- Shift + Tab : Previous layer
- Enter : Edit mode
- Escape : Exit edit mode
```

#### Manipulation rapide
```figma
Transform shortcuts :
- Ctrl/Cmd + D : Duplicate
- Ctrl/Cmd + Shift + H/V : Distribute
- Ctrl/Cmd + G : Group
- Alt + Drag : Duplicate while dragging

Alignment shortcuts :
- Ctrl/Cmd + Shift + L : Align left
- Ctrl/Cmd + Shift + T : Align top
- Ctrl/Cmd + Shift + C : Align center
```

## Études de cas

### 🎨 **Complex design organization**

#### E-commerce product page
```figma
Structure :
- Header (pinned)
  ├── Logo, Navigation, Cart
- Hero section
  ├── Product image, Title, Price
- Product details
  ├── Tabs, Description, Specs
- Related products
  ├── Grid layout, Cards
- Footer (pinned)
  ├── Links, Social, Legal
```

#### Component breakdown
```figma
Reusable components :
- Product card
- Navigation item
- Button variants
- Form inputs
- Image gallery

Nested components :
- Product card > Image + Text
- Navigation > Logo + Menu + CTA
- Form > Label + Input + Error
```

### 📱 **Mobile app structure**

#### Layer hierarchy
```figma
App screens :
- Status bar (44px)
- Navigation bar (56px)
- Tab bar (80px)
- Content area (flexible)
- Modal overlays (full screen)

Component organization :
- Bottom sheets
- Floating action buttons
- Snackbars
- Pull-to-refresh
```

## Conclusion

La gestion efficace des calques est la **base d'un workflow professionnel**. Une organisation claire et cohérente accélère le développement et facilite la collaboration.

> **Rappel :** Prenez le temps d'organiser vos calques au fur et à mesure. Une structure claire au début évite des heures de refactoring plus tard.

## Exercice : Organisez un design complexe

**Temps estimé : 90 minutes**

1. **Analysez** un design existant avec de nombreux calques
2. **Créez** une structure de calques logique et cohérente
3. **Optimisez** les composants pour la réutilisabilité
4. **Testez** les performances avec de nombreux éléments
5. **Documentez** votre approche d'organisation

**Vérification :**
- ✅ Hiérarchie de calques claire et logique
- ✅ Composants réutilisables identifiés
- ✅ Performance optimisée
- ✅ Navigation fluide entre calques
- ✅ Documentation de la structure

---

*Dans le prochain chapitre, nous explorerons l'auto-layout et les grilles pour créer des designs responsive.*
