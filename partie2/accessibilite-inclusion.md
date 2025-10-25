# Accessibilité et inclusion

## Introduction à l'accessibilité

L'**accessibilité** (a11y) n'est pas une option, c'est une **responsabilité**. Un design accessible permet à tous les utilisateurs, quelles que soient leurs capacités, de naviguer et interagir efficacement avec votre produit.

## Standards et réglementations

### 🌍 **Normes WCAG**

#### WCAG 2.1 : Web Content Accessibility Guidelines

```figma
4 principes fondamentaux :
1. Perceptible : Information accessible aux sens
2. Utilisable : Interface navigable
3. Compréhensible : Contenu et navigation clairs
4. Robuste : Compatible avec les technologies

Niveaux de conformité :
- A : Minimum (non recommandé)
- AA : Standard (recommandé)
- AAA : Maximum (optionnel)
```

#### Critères de succès clés

```figma
1.1.1 Contenu non textuel :
- Images : Texte alternatif descriptif
- Icônes : Labels explicites
- Graphiques : Descriptions textuelles

1.4.3 Contraste (minimum) :
- Texte normal : 4.5:1
- Texte large : 3:1
- Éléments graphiques : 3:1

2.4.1 Contourner les blocs :
- Skip links : Navigation rapide
- Table des matières : Accès direct
- Fil d'Ariane : Contexte de navigation

4.1.2 Nom, rôle, valeur :
- Labels explicites pour tous les contrôles
- États des composants communiqués
- Instructions claires pour les formulaires
```

### 📋 **Réglementations par pays**

#### Union Européenne
```figma
Directive (EU) 2016/2102 :
- Sites publics conformes WCAG 2.1 AA
- Déclaration d'accessibilité obligatoire
- Mécanisme de feedback
- Rapports annuels

EN 301 549 :
- Standard européen
- 4 niveaux de conformité
- Tests et validation requis
```

#### États-Unis
```figma
Section 508 :
- Accessibilité pour les handicapés
- Produits ICT du gouvernement
- Conformité ADA (Americans with Disabilities Act)

California Consumer Privacy Act :
- Accessibilité comme droit
- Sanctions pour non-conformité
- Actions collectives possibles
```

#### Canada
```figma
Standard on Web Accessibility :
- WCAG 2.1 AA minimum
- Institutions fédérales
- Tests obligatoires
- Formation du personnel
```

## Types de handicaps et adaptations

### 👁️ **Déficiences visuelles**

#### Cécité totale
```figma
Navigation :
- Screen readers (NVDA, JAWS, VoiceOver)
- Navigation clavier complète
- Descriptions audio

Design requirements :
- Texte alternatif pour toutes les images
- Structure sémantique claire
- Focus indicators visibles
- Pas de contenu image-only
```

#### Malvoyance
```figma
Aides techniques :
- Loupes d'écran
- Contraste élevé
- Police agrandie

Design requirements :
- Contraste minimum 4.5:1
- Texte scalable (jusqu'à 200%)
- Pas de contenu critique en images
- Couleurs non utilisées seules
```

#### Daltonisme
```figma
Types courants :
- Deutéranopie (vert-rouge)
- Protanopie (rouge-vert)
- Tritanopie (bleu-jaune)

Solutions design :
- Icônes avec formes distinctes
- Textes explicites
- Patterns visuels variés
- Tests avec simulateurs
```

### 👂 **Déficiences auditives**

#### Surdité
```figma
Contenu multimédia :
- Captions pour toutes les vidéos
- Transcriptions des podcasts
- Sous-titres synchronisés
- Indicateurs visuels pour les sons

Notifications :
- Alertes visuelles
- Vibrations (mobile)
- Flashs d'écran
- Messages texte
```

### 🖐️ **Déficiences motrices**

#### Mobilité réduite
```figma
Navigation alternative :
- Navigation clavier complète
- Switch control
- Voice control
- Eye tracking

Design requirements :
- Touch targets minimum 44px
- Espacement entre éléments interactifs
- Pas de timeout courts
- Drag & drop évité
```

#### Tremblements
```figma
Aides techniques :
- Sticky keys
- Large touch targets
- Click tolerance
- Undo functionality

Design solutions :
- Boutons larges (minimum 44px)
- Espacement généreux (8px minimum)
- Confirmation avant actions destructives
- Tolerance aux erreurs
```

### 🧠 **Déficiences cognitives**

#### Troubles de l'attention
```figma
Design patterns :
- Interface simplifiée
- Instructions claires et concises
- Progression linéaire
- Feedback immédiat
- Pas de distractions inutiles
```

#### Troubles de la mémoire
```figma
Aides à la navigation :
- Fil d'Ariane persistant
- Indicateurs de progression
- Instructions contextuelles
- Raccourcis vers les fonctionnalités
- Historique des actions
```

#### Troubles du langage
```figma
Contenu simplifié :
- Vocabulaire courant
- Phrases courtes
- Instructions étape par étape
- Visuels explicatifs
- Glossaire intégré
```

## Outils et techniques d'évaluation

### 🛠️ **Outils d'accessibilité**

#### Plugins Figma
```figma
Stark :
- Contraste checker
- Simulateur de daltonisme
- Focus indicators
- Alt text validation

Accessibility :
- WCAG compliance checker
- Color contrast analysis
- Heading structure
- Link validation

Able :
- Screen reader simulation
- Keyboard navigation testing
- Focus management
- ARIA attributes
```

#### Outils externes
```figma
Wave Web Accessibility Evaluator :
- Analyse automatique
- Erreurs et alertes
- Suggestions de correction

axe DevTools :
- Extension navigateur
- Tests automatisés
- Reporting détaillé

Color Contrast Analyzer :
- Test de contraste précis
- Multiple formats
- Export de rapports
```

### 🧪 **Tests utilisateurs**

#### Tests avec utilisateurs handicapés
```figma
Participants :
- Personnes malvoyantes
- Utilisateurs de screen readers
- Personnes à mobilité réduite
- Seniors (60+)
- Personnes avec troubles cognitifs

Méthodologie :
- Tâches réalistes
- Observation directe
- Feedback verbal
- Ajustements itératifs
```

#### Tests automatisés
```figma
Outils :
- Lighthouse accessibility audit
- axe-core testing
- Pa11y command line
- WAVE API

Métriques :
- Score d'accessibilité
- Nombre d'erreurs
- Avertissements
- Suggestions d'amélioration
```

## Design accessible dans Figma

### 🎨 **Contraste des couleurs**

#### Palette accessible
```figma
Couleurs testées :
- Primary vs White : 4.5:1 minimum
- Text gray vs White : 4.5:1 minimum
- Error red vs White : 4.5:1 minimum
- Success green vs White : 4.5:1 minimum

Outils de test :
- Stark contrast checker
- Color contrast plugins
- Manual calculation
```

#### Application cohérente
```figma
Text sur backgrounds :
- Large text (18pt+) : 3:1 minimum
- Normal text (14-18pt) : 4.5:1 minimum
- Small text (<14pt) : 7:1 minimum

Interactive elements :
- Buttons : 4.5:1 minimum
- Links : 4.5:1 minimum
- Form fields : 4.5:1 minimum
```

### ⌨️ **Navigation clavier**

#### Tab order logique
```figma
Navigation séquentielle :
1. Header navigation
2. Main content
3. Sidebar (si applicable)
4. Footer links
5. Modal dialogs (derniers)

Focus indicators :
- Visible outline (2px minimum)
- Contraste 3:1 minimum
- Pas de dotted lines fines
```

#### Raccourcis clavier
```figma
Standards web :
- Tab : Navigation avant
- Shift + Tab : Navigation arrière
- Enter/Espace : Activation
- Escape : Fermeture modales
- Arrow keys : Navigation dans menus

Custom shortcuts :
- Alt + 1 : Aller au contenu principal
- Alt + 2 : Aller à la navigation
- Alt + 3 : Aller à la recherche
```

### 🔊 **Contenu multimédia**

#### Images et graphiques
```figma
Texte alternatif :
- Descriptif et contextuel
- Pas de "image de..."
- Null si décoratif (alt="")

Graphiques complexes :
- Descriptions longues
- Tableaux de données
- Trends expliqués en texte
```

#### Vidéos et audio
```figma
Captions :
- Synchronisées avec l'audio
- Description des sons importants
- Identification des speakers

Transcriptions :
- Texte complet
- Format téléchargeable
- Recherche possible
```

### 📱 **Design mobile accessible**

#### Touch targets
```figma
Taille minimum :
- 44px x 44px (recommandé)
- 24px x 24px (minimum absolu)
- Espacement : 8px entre targets

Positionnement :
- Zone thumb-friendly
- Pas de targets en bordure
- Feedback tactile
```

#### Gestures alternatives
```figma
Multi-touch gestures :
- Zoom : Pinch alternative (buttons)
- Swipe : Arrow keys alternative
- Long press : Right-click alternative
- Shake : Undo button alternative
```

## Structure sémantique

### 🏗️ **HTML sémantique**

#### Éléments structurants
```figma
Headings hierarchy :
- H1 : 1 par page, titre principal
- H2-H6 : Sous-sections logiques
- Pas de skipping de niveaux

Landmarks :
- Header : Navigation principale
- Main : Contenu principal
- Nav : Navigation secondaire
- Aside : Contenu complémentaire
- Footer : Informations de pied
```

#### Listes et tableaux
```figma
Listes :
- Navigation : ul/ol avec li
- Instructions : ol avec étapes numérotées
- Options : ul sans ordre

Tableaux :
- Headers explicites (th)
- Caption descriptive
- Pas de tableaux pour le layout
```

### 🔗 **Liens et boutons**

#### Liens contextuels
```figma
Texte descriptif :
- "Lire l'article sur l'accessibilité"
- Pas de "Cliquez ici" ou "En savoir plus"

Attributes :
- href avec URL complète
- target="_blank" avec warning
- download pour fichiers
```

#### Boutons fonctionnels
```figma
Types de boutons :
- Button : Actions principales
- Submit : Envoi de formulaires
- Reset : Remise à zéro
- Toggle : États on/off

Labels explicites :
- Texte compréhensible
- Icônes avec labels
- États communiqués
```

## Formulaires accessibles

### 📝 **Labels et instructions**

#### Association label-input
```figma
Labels explicites :
- For attribute matching ID
- Position : Above ou left
- Required : Asterisk + screen reader text

Instructions :
- Above field : Contexte général
- Below field : Format requirements
- Inline : Validation messages
```

#### Types d'inputs
```figma
Text inputs :
- Placeholder : Exemple de format
- Pattern : Validation regex
- Min/Max length : Contraintes

Select dropdowns :
- First option : Disabled/informative
- Grouped options : Optgroup
- Search : Si > 10 options

Radio buttons :
- Fieldset avec legend
- Minimum 2 options
- One selection only

Checkboxes :
- Independent options
- Multiple selections
- Clear labeling
```

### ⚠️ **Gestion des erreurs**

#### Messages d'erreur
```figma
Position :
- Below field (primary)
- Summary top (multiple errors)
- Inline with field (space permitting)

Content :
- Specific : "Email format invalide"
- Actionable : "Utilisez format@domain.com"
- Positive : "Entrez un email valide"
```

#### Validation en temps réel
```figma
Progressive validation :
- Format check : During typing
- Availability : On blur
- Completeness : On submit

Visual indicators :
- Red border : Error state
- Green border : Success state
- Warning icon : Attention needed
```

## Tests et validation

### 🧪 **Méthodologie de test**

#### Tests manuels
```figma
Keyboard navigation :
- Tab through all elements
- Enter/Space activation
- Escape modal closing
- Focus visibility

Screen reader testing :
- NVDA (Windows) : Free
- VoiceOver (Mac) : Built-in
- JAWS (Windows) : Professional
```

#### Tests automatisés
```figma
Tools :
- Lighthouse : Chrome DevTools
- axe-core : JavaScript library
- WAVE : Web interface
- Pa11y : Command line

Coverage :
- 30-50% automated detection
- 50-70% manual testing required
- 100% user testing recommended
```

### 📊 **Métriques d'accessibilité**

#### Score d'accessibilité
```figma
Lighthouse scoring :
- 90-100 : Excellent
- 75-89 : Good
- 50-74 : Needs improvement
- 0-49 : Poor

WCAG compliance :
- Level A : 100% passing
- Level AA : 95%+ passing
- Level AAA : 90%+ passing
```

#### Reporting
```figma
Structure du rapport :
- Executive summary
- Detailed findings
- Priority levels
- Recommendations
- Timeline for fixes
- Success metrics
```

## Conclusion

L'accessibilité n'est pas un **coût supplémentaire**, c'est un **investissement** dans l'inclusion. Un design accessible profite à tous les utilisateurs et ouvre votre produit à un marché plus large.

> **Rappel :** L'accessibilité doit être considérée dès le **début du projet**, pas comme une correction de fin.

## Exercice : Audit d'accessibilité

**Temps estimé : 90 minutes**

1. **Analysez** un site web avec Lighthouse
2. **Testez** la navigation clavier complète
3. **Vérifiez** le contraste de toutes les couleurs
4. **Évaluez** les images et leur texte alternatif
5. **Créez** un plan de correction prioritaire

**Vérification :**
- ✅ Score Lighthouse > 90
- ✅ Navigation clavier fonctionnelle
- ✅ Contraste WCAG AA respecté
- ✅ Texte alternatif pertinent
- ✅ Plan d'amélioration documenté

---

*Dans le prochain chapitre, nous explorerons les ateliers utilisateurs et la recherche UX.*
