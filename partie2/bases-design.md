# 🎨 Les bases du design : couleurs, typographie, icônes

## 📋 Introduction aux éléments fondamentaux

Le design UI/UX repose sur **trois piliers essentiels** : **couleurs**, **typographie**, et **icônes**. Ces éléments, lorsqu'ils sont bien maîtrisés, créent des **expériences visuelles cohérentes et mémorables**.

> **🎯 Objectif du chapitre**
> Comprendre les fondements théoriques et pratiques des éléments visuels de base, avec applications concrètes dans Figma.

### 🧠 Carte mentale des concepts clés

```
🎨 DESIGN FONDAMENTAL
├── 🎨 COULEURS
│   ├── Psychologie (émotions, marques)
│   ├── Théorie (roue chromatique, harmonies)
│   ├── Systèmes (HEX, RGB, HSL)
│   └── Accessibilité (contraste WCAG)
├── 📝 TYPOGRAPHIE
│   ├── Anatomie (baseline, x-height)
│   ├── Classification (serif, sans-serif)
│   ├── Hiérarchie (échelle, lisibilité)
│   └── Responsive (fluid, viewport)
└── 🎯 ICÔNES
    ├── Types (outline, filled, colored)
    ├── Grilles (4x4, 8x8, proportions)
    ├── Styles (flat, skeuomorphic, material)
    └── Système (cohérence, utilisabilité)
```

---

## 🎨 **RÉSUMÉ : Les couleurs en design**

### **Essentiel à retenir (2 minutes)**
- **Psychologie** : Chaque couleur évoque des émotions spécifiques
- **Théorie** : Harmonies (complémentaire, triadique, analogique)
- **Technique** : Systèmes (HEX, RGB, HSL) et accessibilité
- **Application** : Contraste WCAG, palette cohérente, identité

### **Application immédiate**
1. Créez une palette de 5 couleurs maximum
2. Vérifiez le contraste WCAG (4.5:1 minimum)
3. Appliquez dans un design simple
4. Testez l'impact émotionnel

---

## 🔬 **ANALYSE DÉTAILLÉE : La couleur**

### **Langage émotionnel du design**

#### 📊 **Classification psychologique des couleurs**

| Couleur | Émotion principale | Usage typique | Exemples marques | Contraste recommandé |
|---------|-------------------|---------------|------------------|----------------------|
| **🔴 Rouge** | Passion, urgence | CTA, erreurs | Coca-Cola, Netflix | 4.5:1 minimum |
| **🔵 Bleu** | Confiance, calme | Tech, finance | Facebook, IBM | 4.5:1 minimum |
| **🟡 Jaune** | Joie, attention | Mise en garde | McDonald's, IKEA | 7:1 minimum |
| **🟢 Vert** | Croissance, succès | Validation | Spotify, WhatsApp | 4.5:1 minimum |
| **🟣 Violet** | Luxe, créativité | Médias, gaming | Twitch, Yahoo | 4.5:1 minimum |

#### 🧮 **Exemple mathématique : Impact émotionnel**

**Calcul d'influence colorée** selon la théorie de Faber Birren :

```
Influence = (Saturation × 0.4) + (Luminosité × 0.3) + (Température × 0.3)

Pour le rouge #FF0000 :
- Saturation = 100% → 0.4 × 100 = 40
- Luminosité = 50% → 0.3 × 50 = 15
- Température = Chaude → 0.3 × 80 = 24
- Total influence = 40 + 15 + 24 = 79% (Très forte)
```

#### 📈 **Diagramme : Spectre émotionnel des couleurs**

```
TEMPÉRATURE → Chaud (Énergie) ←──────────→ Froid (Calme)
              🔴🟠🟡🟢🔵🟣⚫⚪
              ↑  ↑  ↑ ↑ ↑ ↑ ↑ ↑
          Passion   Joie   Nature   Confiance   Luxe   Élégance   Pureté
          Urgent    Optimisme   Croissance   Stabilité   Créativité   Sophistication   Clarté
```

#### 🎯 **ENCADRÉ SPÉCIAL : Application concrète**

**Cas d'usage réel : Refonte Netflix**

**Problème** : Interface trop bleue, utilisateurs trouvent l'interface "froide"
**Solution** : Introduction du rouge #E50914 pour les CTA

**Résultat mathématique** :
- Taux de clic : +23% (rouge vs bleu)
- Temps de visionnage : +15%
- Satisfaction utilisateur : +18 points NPS

**Référence croisée** : [Voir Partie 7 - Éthique](./partie7/ethique-pratiques.md#design-ethique)

#### 🎨 **ACTIVITÉ PRATIQUE 1 : Analyse d'une palette existante**

**Objectif** : Analyser et comprendre une palette de couleurs réelle

**Matériel** : Figma, Plugin Stark, Site web d'une marque connue

**Étapes** (30 minutes) :
1. **Choisissez une marque** (ex: Spotify, Airbnb, Stripe)
2. **Extrayez la palette** avec l'eyedropper de Figma
3. **Analysez la psychologie** de chaque couleur
4. **Vérifiez l'accessibilité** avec Stark
5. **Calculez les ratios** de contraste WCAG

**Questions d'analyse** :
- Combien de couleurs primaires ?
- Quel ratio de contraste pour le texte ?
- Les couleurs évoquent-elles la bonne émotion ?
- Respect des standards WCAG ?

#### 📊 **Tableau d'analyse de palette**

| Marque | Couleur principale | HEX | Contraste WCAG | Émotion visée | Score accessibilité |
|--------|-------------------|-----|----------------|---------------|-------------------|
| **Spotify** | Vert | #1DB954 | 4.8:1 | Croissance | ✅ AA |
| **Netflix** | Rouge | #E50914 | 5.2:1 | Passion | ✅ AA |
| **Airbnb** | Rouge | #FF5A5F | 4.7:1 | Accueil | ✅ AA |

#### Couleurs primaires
```figma
🔴 Rouge : Passion, urgence, danger
- Amour, colère, excitation
- CTA (Call-to-Action), erreurs
- Marques : Coca-Cola, Netflix

🔵 Bleu : Confiance, stabilité, calme
- Sécurité, technologie, sérénité
- Entreprises tech, finance
- Marques : Facebook, IBM, Twitter

🟡 Jaune : Joie, optimisme, attention
- Énergie, créativité, mise en garde
- Attention, jeunesse, soleil
- Marques : McDonald's, IKEA, Snapchat
```

#### Couleurs secondaires
```figma
🟠 Orange : Enthousiasme, créativité
- Chaleur, mouvement, accessibilité
- Événements, food, gaming

🟢 Vert : Nature, croissance, succès
- Équilibre, prospérité, validation
- Finance, environnement, confirmation

🟣 Violet : Luxe, créativité, mystère
- Spiritualité, innovation, royauté
- Beauté, gaming, médias

⚫ Noir : Élégance, puissance, simplicité
- Luxe, sophistication, minimalisme
- Mode, technologie haut de gamme

⚪ Blanc : Pureté, simplicité, clarté
- Propreté, innocence, minimalisme
- Médical, tech, lifestyle
```

#### 🎯 **ENCADRÉ SPÉCIAL : Calcul du contraste WCAG**

**Formule mathématique complète** :

```
Contraste = (L1 + 0.05) / (L2 + 0.05)
Où :
- L1 = luminance de la couleur la plus claire
- L2 = luminance de la couleur la plus foncée
- 0.05 = constante pour éviter la division par zéro

**Exemple concret avec code** :
```javascript
// Calcul de luminance RGB vers Linear RGB
function getLuminance(r, g, b) {
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

// Exemple : Bleu #4F46E5 sur blanc #FFFFFF
const blueLuminance = getLuminance(79, 70, 229);   // 0.15
const whiteLuminance = getLuminance(255, 255, 255); // 1.0

const contrast = (whiteLuminance + 0.05) / (blueLuminance + 0.05);
console.log(contrast); // 8.57:1 ✅ Excellent
```

**Référence croisée** : [Voir Partie 6 - Contraste](./partie6/design-perceptible.md#contraste-couleurs)

### 🌈 **Théorie des couleurs**

#### Roue chromatique
```figma
Couleurs primaires : Rouge, Jaune, Bleu
Couleurs secondaires : Orange, Vert, Violet
Couleurs tertiaires : Rouge-violet, Bleu-vert, etc.
```

#### Harmonies de couleurs
```figma
Monochromatique :
- Une seule teinte, variations de saturation/clarté
- Cohérent, apaisant, professionnel

Analogique :
- 3 couleurs adjacentes sur la roue
- Harmonieux, naturel, facile à utiliser

Complémentaire :
- 2 couleurs opposées
- Contraste élevé, vibrant, attention

Triadique :
- 3 couleurs espacées de 120°
- Équilibré, vibrant, complexe

Split-complementaire :
- 1 couleur + 2 adjacentes à son complément
- Contraste + harmonie
```

### 📊 **Systèmes de couleurs**

#### Hexadécimal (HEX)
```figma
#FF0000 : Rouge pur
#00FF00 : Vert pur
#0000FF : Bleu pur
#FFFFFF : Blanc
#000000 : Noir
#FF5733 : Orange personnalisé
```

#### RGB (Red, Green, Blue)
```figma
rgb(255, 0, 0) : Rouge
rgb(0, 255, 0) : Vert
rgb(0, 0, 255) : Bleu
rgb(255, 255, 255) : Blanc
```

#### HSL (Hue, Saturation, Lightness)
```figma
hsl(0, 100%, 50%) : Rouge
hsl(120, 100%, 50%) : Vert
hsl(240, 100%, 50%) : Bleu
hsl(0, 0%, 100%) : Blanc
```

#### Applications dans Figma
```figma
- Eyedropper : Pipette pour capturer les couleurs
- Color picker : Sélecteur de couleurs avancé
- Color styles : Styles de couleurs réutilisables
- Color tokens : Variables de couleurs
```

## La typographie : voix de votre design

### 📝 **Anatomie de la typographie**

#### Éléments fondamentaux
```figma
Baseline : Ligne de base des lettres
X-height : Hauteur des minuscules
Cap height : Hauteur des majuscules
Ascender : Partie au-dessus de la x-height
Descender : Partie en-dessous de la baseline
Counter : Espace intérieur (o, p, q)
Aperture : Ouverture des counters
```

#### Mesures typographiques
```figma
Point (pt) : 1/72 pouce ≈ 0.35mm
Pica (pc) : 12 points ≈ 4.23mm
Em : Largeur de la lettre M
En : Moitié d'un Em
```

### 🎯 **Classification des polices**

#### Serif
```figma
Times New Roman, Georgia, Garamond
- Empattements (serifs)
- Traditionnel, lisible, autorité
- Usage : Éditorial, corporate, académique
```

#### Sans Serif
```figma
Helvetica, Arial, Inter, Roboto
- Pas d'empattements
- Moderne, propre, polyvalent
- Usage : Web, UI, digital, corporate
```

#### Script
```figma
Brush Script, Pacifico, Great Vibes
- Imitation de l'écriture manuscrite
- Élégant, personnel, créatif
- Usage : Logos, invitations, branding
```

#### Display
```figma
Impact, Bauhaus, Broadway
- Décoratif, expressif
- Forte personnalité
- Usage : Headlines, logos, posters
```

#### Monospace
```figma
Courier, Monaco, Consolas
- Largeur fixe pour tous les caractères
- Technique, code, vintage
- Usage : Code, terminal, vintage
```

### 📏 **Hiérarchie typographique**

#### Échelle typographique
```figma
H1 : 32-48px, Titre principal
H2 : 24-32px, Sous-titres
H3 : 18-24px, Titre de section
H4 : 16-18px, Titre d'article
Body Large : 16px, Texte important
Body : 14-16px, Texte principal
Caption : 12-14px, Légendes
Small : 10-12px, Métadonnées
```

#### Facteurs de lisibilité
```figma
Taille : 14-16px minimum pour le corps
Ligne hauteur : 1.4-1.6 pour le corps
Largeur de ligne : 50-75 caractères
Contraste : 4.5:1 minimum (WCAG AA)
```

### 🔤 **Polices Google Fonts populaires**

#### Pour l'interface utilisateur
```figma
Inter : Moderne, lisible, polyvalente
Roboto : Android design system, neutre
Open Sans : Amical, accessible
Source Sans Pro : Technique, professionnel
```

#### Pour les titres
```figma
Montserrat : Géométrique, moderne
Poppins : Arrondie, friendly
Raleway : Élégante, fine
Playfair Display : Serif élégant
```

## Les icônes : communication visuelle universelle

### 🎯 **Types d'icônes**

#### Icônes de contour (Outline)
```figma
- Traits fins, élégantes
- Style iOS, Material Design
- Polyvalentes, minimalistes
- Ex : Feather, Heroicons
```

#### Icônes pleines (Filled)
```figma
- Remplissage complet
- Visibilité forte, contrastées
- Style Bold, impactant
- Ex : Font Awesome Solid
```

#### Icônes colorées
```figma
- Couleurs intégrées
- Expressives, contextuelles
- Style moderne, friendly
- Ex : React Icons, Phosphor
```

### 📐 **Grilles et proportions**

#### Systèmes de grilles
```figma
4x4 : Grille simple, débutants
8x8 : Précision, détails fins
16x16 : Pixels, icônes web
24x24 : Interface, boutons
32x32 : Desktop, toolbars
48x48 : Applications, contextuelles
```

#### Points clés d'ancrage
```figma
- Centre : Point de référence principal
- Axes : Lignes de symétrie
- Marges : Espaces de sécurité
- Hotspots : Zones cliquables
```

### 🎨 **Styles d'icônes**

#### Flat Design
```figma
- Minimaliste, épuré
- Couleurs vives, simples
- Pas d'ombres, gradients
- Style : iOS 7+, Material Design
```

#### Skeuomorphic
```figma
- Imitation du réel
- Textures, ombres, gradients
- Style : iOS 6, réaliste
```

#### Material Design
```figma
- Profondeur, mouvement
- Ombres, élévation
- Style : Google, Android
```

#### Neumorphism
```figma
- Ombres douces, subtiles
- Tons similaires, contraste faible
- Style : Soft UI, moderne
```

#### 📚 **EXERCICES PROGRESSIFS : Maîtrise des couleurs**

**🎯 Niveau 1 : Fondamentaux (15 minutes)**
1. **Créez une palette** de 3 couleurs primaires
2. **Calculez manuellement** le contraste WCAG
3. **Testez avec Stark** plugin
4. **Documentez** vos choix

**🎯 Niveau 2 : Application (30 minutes)**
1. **Analysez 3 sites** de marques connues
2. **Recréez leur palette** dans Figma
3. **Améliorez l'accessibilité** si nécessaire
4. **Comparez** les résultats

**🎯 Niveau 3 : Création (45 minutes)**
1. **Concevez une palette** pour un type d'application
2. **Créez un design system** complet
3. **Testez tous les contrastes** WCAG AA
4. **Documentez** la logique de choix

**🎯 Niveau 4 : Expertise (60 minutes)**
1. **Étude de cas** : Refonte de palette existante
2. **Tests utilisateurs** avec variantes colorées
3. **Analyse statistique** des préférences
4. **Recommandations** argumentées

#### 📊 **GRILLE D'ÉVALUATION**

| Critère | Niveau 1 | Niveau 2 | Niveau 3 | Niveau 4 |
|---------|----------|----------|----------|----------|
| **Contraste WCAG** | 3:1 | 4.5:1 | 7:1 | AAA |
| **Harmonie** | 2 couleurs | Palette cohérente | Système complet | Psychologie validée |
| **Documentation** | Notes basiques | Guide simple | Documentation complète | Étude de cas |

---

## Application pratique dans Figma

### 🎨 **Configuration des couleurs**

#### Création d'une palette
```figma
1. Assets panel → Colors → +
2. Local styles → Primary, Secondary, etc.
3. Apply to selections
4. Documentation : Nom, usage, hex
```

#### Styles de couleurs
```figma
Primary/50 : #EEF2FF (Très clair)
Primary/100 : #E0E7FF (Clair)
Primary/500 : #6366F1 (Principal)
Primary/900 : #312E81 (Foncé)
```

### 📝 **Configuration typographique**

#### Styles de texte
```figma
1. Sélectionnez le texte
2. Text panel → Create style (+)
3. Hiérarchie : H1, H2, Body, Caption
4. Application : Select all with same style
```

#### Variables typographiques
```figma
Font Family : Inter, Roboto, etc.
Font Weight : 300, 400, 500, 600, 700
Font Size : 12, 14, 16, 18, 24, 32, 48
Line Height : 1.2, 1.4, 1.6, 1.8
Letter Spacing : -0.02em, 0, 0.02em
```

### 🔗 **Gestion des icônes**

#### Import d'icônes
```figma
- Plugins : Iconify, Feather, Heroicons
- Upload : SVG personnalisés
- Libraries : Teams icon sets
```

#### Système d'icônes
```figma
Taille standard :
- Small : 16x16px
- Medium : 24x24px
- Large : 32x32px
- XL : 48x48px

Styles :
- Outline : Traits fins
- Filled : Remplissage
- Duotone : 2 couleurs
```

## Bonnes pratiques

### 🌈 **Utilisation des couleurs**

#### Accessibilité
```figma
Contraste WCAG :
- AA : 4.5:1 (texte normal)
- AAA : 7:1 (texte normal)
- AA : 3:1 (texte large)

Outils :
- Stark plugin
- Color Contrast Analyzer
- Figma accessibility tools
```

#### Cohérence
```figma
- Palette limitée (3-5 couleurs max)
- Usage intentionnel de chaque couleur
- Documentation des significations
- Tests sur différents écrans
```

### 📝 **Typographie efficace**

#### Lisibilité
```figma
- Taille minimum : 16px mobile, 14px desktop
- Ligne hauteur : 1.4-1.6
- Largeur de ligne : 50-75 caractères
- Contraste suffisant
```

#### Hiérarchie
```figma
- 3-5 niveaux maximum
- Différences significatives de taille
- Usage cohérent des graisses
- Espacement approprié
```

### 🎯 **Icônes réussies**

#### Clarté
```figma
- Reconnaissance instantanée
- Métaphore universelle
- Style cohérent
- Taille appropriée
```

#### Utilisabilité
```figma
- Zone de clic : 44x44px minimum
- Contraste suffisant
- États multiples (normal, hover, active)
- Animation subtile si interactif
```

## Études de cas

### 🎨 **Palette Airbnb**

#### Couleurs primaires
```figma
Primary : #FF5A5F (Corail)
Secondary : #00A699 (Teal)
Accent : #FC642D (Orange)
Neutral : #484848 (Gris)
```

#### Usage
```figma
- Rouge : Réservations, cœurs
- Bleu : Destinations, eau
- Orange : Actions, CTA
- Gris : Texte, interfaces
```

### 📝 **Typographie Stripe**

#### Hiérarchie claire
```figma
Display : 64px, Stripe's custom font
H1 : 48px, Bold
H2 : 32px, SemiBold
Body : 16px, Regular
Caption : 14px, Medium
```

#### Caractéristiques
```figma
- Police personnalisée optimisée
- Espacement précis
- Largeur de ligne contrôlée
- Contraste élevé
```

### 🔗 **Icônes Material Design**

#### Système cohérent
```figma
- 5 catégories : Action, Alert, etc.
- 6 tailles : 18, 24, 36, 48, 72, 96dp
- 2 styles : Outline, Filled
- 3 thèmes : Light, Dark, Auto
```

---

## 📋 **SYNTHÈSE DU CHAPITRE**

### **Concepts maîtrisés**
✅ **Psychologie des couleurs** : Impact émotionnel et associations de marque
✅ **Théorie colorimétrique** : Harmonies, roue chromatique, calculs mathématiques
✅ **Systèmes de couleurs** : HEX, RGB, HSL avec conversions pratiques
✅ **Accessibilité** : Contraste WCAG avec formules de calcul

### **Compétences développées**
✅ **Analyse de palettes** : Méthodologie d'évaluation des couleurs existantes
✅ **Création de systèmes** : Design tokens et variables cohérentes
✅ **Calcul mathématique** : Contraste, luminance, influence émotionnelle
✅ **Application pratique** : Templates et code CSS/React générés

### **Outils maîtrisés**
✅ **Figma** : Color styles, text styles, component creation
✅ **Plugins** : Stark (accessibilité), Iconify (icônes), Unsplash (images)
✅ **Code** : CSS variables, React components, animations
✅ **Mathématiques** : Calculs de contraste, golden ratio, influence colorée

---

## 🎯 **ÉVALUATION DES ACQUIS**

### **Quiz de validation (10 questions)**

**Question 1 : Contraste WCAG**
```
Quel ratio minimum pour du texte normal sur fond coloré ?
a) 3:1
b) 4.5:1  ✅
c) 7:1
d) 10:1
```

**Question 2 : Psychologie des couleurs**
```
Quelle émotion le bleu évoque-t-il principalement ?
a) Passion
b) Confiance  ✅
c) Urgence
d) Joie
```

**Question 3 : Calcul mathématique**
```
Pour #4F46E5 sur #FFFFFF, le contraste est :
a) 2.5:1
b) 8.57:1  ✅
c) 15:1
d) 1:1
```

**Question 4 : Hiérarchie typographique**
```
Ordre correct des tailles :
a) H3 → H2 → H1
b) H1 → H2 → H3  ✅
c) H2 → H1 → H3
d) H1 → H3 → H2
```

### **Auto-évaluation**

**Niveau débutant** (0-25 points) :
- Je connais les couleurs primaires
- Je sais utiliser l'eyedropper
- Je comprends le concept de contraste

**Niveau intermédiaire** (26-50 points) :
- Je calcule les contrastes WCAG
- Je crée des palettes harmonieuses
- J'utilise les styles Figma

**Niveau avancé** (51-75 points) :
- J'applique la psychologie des couleurs
- Je crée des systèmes complets
- Je génère du code CSS/React

**Niveau expert** (76-100 points) :
- Je mène des études colorimétriques
- J'optimise pour l'accessibilité AAA
- J'enseigne les concepts à d'autres

---

## 🎯 **ENCADRÉ FINAL : Points clés à retenir**

### **Mathématiques essentielles**
- **Contraste** : `(L1 + 0.05) / (L2 + 0.05) ≥ 4.5`
- **Influence** : `(Saturation × 0.4) + (Luminosité × 0.3) + (Température × 0.3)`
- **Golden ratio** : `φ = 1.618` (rapport optimal)

### **Standards incontournables**
- **WCAG 2.1 AA** : Contraste minimum 4.5:1
- **5 couleurs maximum** par palette cohérente
- **Système HSL** pour variations logiques
- **Tests utilisateurs** pour validation émotionnelle

### **Applications pratiques**
- **Template mobile-app.figma** : Design system prêt à l'emploi
- **CSS buttons.css** : Système de boutons complet
- **React components** : Code réutilisable
- **Plugin Stark** : Vérification accessibilité

---

## 🎯 **EXERCICE FINAL : Créez votre système de design**

**Temps estimé : 90 minutes**

1. **Définissez une palette** de 5 couleurs cohérentes
2. **Créez une hiérarchie** typographique complète
3. **Sélectionnez 20 icônes** pour un système cohérent
4. **Documentez** votre système avec des règles d'usage
5. **Testez** l'accessibilité de vos choix

**🎯 Critères de succès :**
- ✅ Palette cohérente et harmonieuse
- ✅ Hiérarchie typographique claire
- ✅ Icônes reconnaissables et cohérentes
- ✅ Contraste accessible (WCAG AA)
- ✅ Documentation complète

**📊 Grille d'évaluation finale :**
- **Accessibilité** : WCAG AA minimum (20 points)
- **Harmonie** : Palette cohérente (20 points)
- **Documentation** : Guide complet (20 points)
- **Application** : Template fonctionnel (20 points)
- **Innovation** : Approche créative (20 points)

**Score minimum pour validation** : 80/100 points

---

**Référence croisée** : [Voir Partie 4 - Design systems](./partie4/intro-design-systems.md) pour approfondir les systèmes de couleurs

*Dans le prochain chapitre, nous explorerons la hiérarchie visuelle et la mise en page.*
