# Découverte de l'interface Figma

## Vue d'ensemble de l'interface

L'interface de Figma est conçue pour être **intuitive** et **efficace**. Elle s'organise autour de plusieurs zones principales que nous allons explorer en détail.

## La barre d'outils principale

### 🎨 **Zone de design** (Centre)
C'est votre **espace de travail principal** où vous créez et modifiez vos designs.

**Éléments clés :**
- **Canvas** : Zone de travail infinie
- **Frames** : Conteneurs pour vos designs (équivalent des pages)
- **Layers** : Hiérarchie des éléments

### 🧭 **Barre d'outils gauche** (Outils)

#### Outils de sélection
```figma
V : Move (Sélection et déplacement)
H : Hand (Navigation dans le canvas)
```

#### Outils de création
```figma
R : Rectangle (Formes rectangulaires)
O : Ellipse (Cercles et ovales)
L : Line (Lignes et flèches)
P : Pen (Tracés vectoriels)
T : Text (Ajout de texte)
I : Image (Insertion d'images)
```

#### Outils avancés
```figma
A : Slice (Export d'éléments)
C : Comment (Annotations)
D : Component (Création de composants)
```

### 📋 **Panneau des calques** (Gauche)

#### Structure hiérarchique
```
Page 1
├── Frame (Desktop)
│   ├── Header
│   ├── Navigation
│   └── Content
└── Frame (Mobile)
    ├── Status Bar
    └── Main Content
```

#### Types de calques
- **Frames** : Conteneurs de pages (bleu)
- **Groups** : Regroupements logiques (violet)
- **Components** : Éléments réutilisables (vert)
- **Instances** : Copies de composants (vert)
- **Text** : Calques texte (rose)
- **Shapes** : Formes vectorielles (rouge)
- **Images** : Calques bitmap (violet)

### 🎯 **Panneau des propriétés** (Droite)

#### Onglet Design
```figma
Selection → Properties
- Fill : Couleur de fond
- Stroke : Contour
- Effects : Ombres, flous
- Layout : Position, taille
- Typography : Police, taille
```

#### Onglet Prototype
```figma
Interactions → Prototype
- Connections : Liens entre frames
- Animations : Transitions
- Triggers : Événements déclencheurs
```

#### Onglet Inspect
```figma
Code → Inspect
- CSS : Code généré
- iOS/Android : Code natif
- Measurements : Dimensions
```

### 📊 **Barre d'état** (Bas)

#### Informations contextuelles
```
Zoom : 100% | Frames : 3 | Comments : 2 | Users : 1
```

#### Outils de zoom
```figma
Ctrl/Cmd + Molette : Zoom
Ctrl/Cmd + 0 : Ajuster à la fenêtre
Ctrl/Cmd + 1 : Zoom 100%
Ctrl/Cmd + 2 : Zoom à la sélection
```

## Navigation et raccourcis

### 🖱️ **Navigation souris**

#### Zoom et déplacement
```figma
- Molette : Zoom in/out
- Ctrl/Cmd + Molette : Zoom plus rapide
- Espace + Glisser : Déplacement rapide
- Alt + Molette : Zoom centré
```

#### Sélection précise
```figma
- Clic simple : Sélection élément
- Shift + Clic : Sélection multiple
- Double-clic : Édition directe
- Alt + Clic : Sélection dans la hiérarchie
```

### ⌨️ **Raccourcis clavier essentiels**

#### Navigation
```figma
Ctrl/Cmd + 1-9 : Onglets calques
Ctrl/Cmd + Tab : Onglets suivants
Ctrl/Cmd + Shift + Tab : Onglets précédents
Ctrl/Cmd + [ / ] : Monter/Descendre dans la hiérarchie
```

#### Outils
```figma
V : Move tool
T : Text tool
R : Rectangle tool
O : Ellipse tool
P : Pen tool
A : Slice tool
```

#### Édition
```figma
Ctrl/Cmd + D : Dupliquer
Ctrl/Cmd + G : Grouper
Ctrl/Cmd + Shift + G : Dégrouper
Ctrl/Cmd + Z : Annuler
Ctrl/Cmd + Y : Rétablir
```

## Modes d'affichage

### 👁️ **Mode présentation**

#### Activation
```figma
Shift + P : Mode présentation
Echap : Sortir du mode
```

#### Navigation
```figma
- Flèches : Navigation entre frames
- Espace : Suivant
- Shift + Espace : Précédent
- Clic : Interaction avec les prototypes
```

### 🔍 **Mode zoom adaptatif**

#### Raccourcis utiles
```figma
Ctrl/Cmd + 0 : Ajuster à la fenêtre
Ctrl/Cmd + Alt + 0 : Ajuster à la sélection
Ctrl/Cmd + 1 : Zoom 100%
Ctrl/Cmd + 2 : Zoom sur la sélection
Ctrl/Cmd + 3 : Zoom sur tous les objets
```

## Panneau des propriétés en détail

### 🎨 **Onglet Design**

#### Position et taille
```figma
X : Position horizontale
Y : Position verticale
W : Largeur
H : Hauteur
Rotation : Angle de rotation
```

#### Appearance
```figma
Fill : Couleur de fond
- Solid color : Couleur unie
- Linear gradient : Dégradé linéaire
- Radial gradient : Dégradé radial
- Image : Image de fond

Stroke : Contour
- Weight : Épaisseur
- Style : Trait plein/pointillé
- Position : Intérieur/Centre/Extérieur
```

#### Effects
```figma
Drop shadow : Ombre portée
Inner shadow : Ombre intérieure
Layer blur : Flou de calque
Background blur : Flou d'arrière-plan
```

#### Layout (Auto-layout)
```figma
Direction : Horizontal/Vertical
Alignment : Alignement des éléments
Spacing : Espacement
Padding : Marges internes
```

### 🔗 **Onglet Prototype**

#### Interactions
```figma
Connection : Lier deux frames
Animation : Type de transition
- Instant : Immédiat
- Dissolve : Fondu
- Smart animate : Animation intelligente
- Push : Glissement
- Slide : Diapositive

Trigger : Événement déclencheur
- On click : Au clic
- On hover : Au survol
- While hovering : Pendant le survol
- On drag : Au glissement
```

#### Navigation
```figma
Back : Bouton retour
Home : Retour à l'accueil
Close : Fermer la modale
Open link : Ouvrir un lien externe
```

## Gestion des calques

### 📚 **Panneau des calques**

#### Organisation
```figma
- Drag & Drop : Réorganiser
- Ctrl/Cmd + Clic : Sélection multiple
- Shift + Clic : Sélection en série
- Alt + Clic : Sélection dans la hiérarchie
```

#### Actions contextuelles
```figma
Right-click → Actions :
- Rename : Renommer
- Duplicate : Dupliquer
- Copy properties : Copier les propriétés
- Hide/Show : Masquer/Afficher
- Lock/Unlock : Verrouiller/Déverrouiller
```

### 🎯 **Recherche et filtrage**

#### Recherche de calques
```figma
Ctrl/Cmd + / : Recherche globale
- Tapez le nom du calque
- Utilisez les filtres
- Naviguez avec les flèches
```

#### Filtres de calques
```figma
Filter by type :
- Frames only
- Components only
- Text only
- Hidden layers
- Locked layers
```

## Outils de précision

### 📏 **Guides et grilles**

#### Création de guides
```figma
Glisser depuis les règles :
- Horizontal : Haut/Bas
- Vertical : Gauche/Droite
- Ctrl/Cmd + Glisser : Guide magnétique
```

#### Grilles de mise en page
```figma
Right-click → Add guides :
- Columns : Colonnes
- Rows : Lignes
- Center guides : Guides centrales
```

### 🎯 **Outil de mesure**

#### Mesures dynamiques
```figma
Sélection → Mesures :
- Distance entre éléments
- Taille des éléments
- Angles et rayons
- Espacement automatique
```

#### Smart guides
```figma
- Alignement automatique
- Distribution égale
- Snap to pixels
- Snap to objects
```

## Modes de collaboration

### 👥 **Collaborateurs en temps réel**

#### Indicateurs visuels
```figma
- Curseurs colorés : Position des autres utilisateurs
- Noms : Identification des collaborateurs
- Avatars : Photos de profil
- Activity : Actions en cours
```

#### Communication
```figma
- Comments : Annotations textuelles
- Mentions : @nomutilisateur
- Voice chat : Communication audio
- Screen share : Partage d'écran
```

### 💬 **Système de commentaires**

#### Ajout de commentaires
```figma
C : Outil commentaire
- Clic sur l'élément
- Taper le commentaire
- @mentionner quelqu'un
```

#### Gestion des retours
```figma
- Resolve : Marquer comme résolu
- Reply : Répondre
- Edit : Modifier
- Delete : Supprimer
```

## Personnalisation de l'interface

### 🎨 **Thèmes et apparence**

#### Changement de thème
```figma
Preferences → Interface :
- Light : Thème clair
- Dark : Thème sombre
- Auto : Adaptatif
```

#### Taille d'interface
```figma
Preferences → Interface :
- Compact : Interface réduite
- Normal : Interface standard
- Spacious : Interface aérée
```

### 🔧 **Configuration avancée**

#### Panneaux personnalisables
```figma
View → Panels :
- Layers : Afficher/Masquer calques
- Properties : Afficher/Masquer propriétés
- Assets : Afficher/Masquer ressources
```

#### Disposition des panneaux
```figma
Drag & Drop des onglets :
- Dock à gauche/droite
- Float librement
- Stack verticalement
```

## Raccourcis de productivité

### ⚡ **Raccourcis avancés**

#### Manipulation d'objets
```figma
Ctrl/Cmd + Shift + K : Scale proportionnellement
Ctrl/Cmd + Alt + V : Dupliquer verticalement
Ctrl/Cmd + Alt + H : Dupliquer horizontalement
Alt + Drag : Dupliquer en glissant
```

#### Navigation rapide
```figma
Ctrl/Cmd + Shift + H : Masquer interface
Ctrl/Cmd + \ : Afficher/Masquer règles
Ctrl/Cmd + ; : Afficher/Masquer guides
F : Focus sur la sélection
```

#### Édition de texte
```figma
T : Créer du texte
Double-clic : Éditer texte existant
Ctrl/Cmd + B : Gras
Ctrl/Cmd + I : Italique
Ctrl/Cmd + U : Souligné
```

## Modes d'affichage spécialisés

### 🔍 **Mode d'inspection**

#### Activation
```figma
Tab : Basculer vers Inspect
- View code : Voir le code CSS
- Export assets : Exporter les ressources
- Check measurements : Vérifier les dimensions
```

### 📱 **Mode responsive**

#### Test des breakpoints
```figma
Frame properties → Responsive :
- Fixed : Taille fixe
- Horizontal : Largeur adaptative
- Vertical : Hauteur adaptative
- Fill : Plein écran
```

#### Multi-device preview
```figma
- Desktop : 1440x1024
- Tablet : 768x1024
- Mobile : 375x667
- Custom : Dimensions personnalisées
```

## Conclusion

L'interface de Figma est conçue pour s'adapter à votre workflow. Prenez le temps d'explorer chaque panneau et de personnaliser les raccourcis selon vos besoins.

> **Astuce :** Utilisez `Ctrl/Cmd + Shift + ?` pour voir tous les raccourcis disponibles à tout moment !

## Exercice : Explorez l'interface

**Temps estimé : 45 minutes**

1. **Créez un nouveau fichier** avec plusieurs frames
2. **Explorez chaque panneau** (calques, propriétés, assets)
3. **Testez les raccourcis** clavier principaux
4. **Personnalisez** votre interface (thème, disposition)
5. **Créez des commentaires** et testez la collaboration

**Vérification :**
- ✅ Navigation fluide entre les outils
- ✅ Utilisation des raccourcis principaux
- ✅ Personnalisation de l'interface
- ✅ Création d'un design simple
- ✅ Ajout de commentaires

---

*Dans le prochain chapitre, nous découvrirons FigJam et FigmaDeck, les outils complémentaires de Figma.*
