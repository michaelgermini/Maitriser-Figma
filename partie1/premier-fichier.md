# Prise en main rapide : créer son premier fichier

## Objectif du chapitre

Dans ce chapitre, nous allons créer votre **premier projet Figma** complet. Vous apprendrez à :
- Structurer un fichier Figma
- Créer des designs simples mais efficaces
- Utiliser les outils de base
- Appliquer les principes du design

## Création du fichier

### 📁 **Nouveau fichier**

#### Étapes de création
```figma
1. File → New file (ou Ctrl/Cmd + N)
2. Choisissez un template :
   - Blank : Page vierge
   - Mobile : Template mobile
   - Desktop : Template desktop
   - Presentation : Template présentation
```

#### Configuration initiale
```figma
- Nom : "Mon Premier Design"
- Description : "Projet d'apprentissage Figma"
- Thumbnail : Capture d'écran automatique
- Team : Personnel (par défaut)
```

### 🎨 **Structure du projet**

#### Pages organisées
```figma
📄 Pages recommandées :
├── 🏠 Cover (Page de garde)
├── 💻 Desktop (Version bureau)
├── 📱 Mobile (Version mobile)
├── 🧩 Components (Composants)
└── 📋 Assets (Ressources)
```

## Création du design : Application mobile

### 📱 **Frame mobile**

#### Configuration
```figma
1. Frame tool (F)
2. Template : Phone - Portrait
3. Dimensions : 375x812 (iPhone 12)
4. Background : #FFFFFF
```

#### Grid et guides
```figma
View → Layout grids :
- 4 colonnes, 16px gutter
- 8px margin des deux côtés
- Guides centrales activées
```

### 🎯 **Header de l'application**

#### Background
```figma
Sélection → Fill : #4F46E5 (Indigo 600)
Hauteur : 64px
Position : Top de la frame
```

#### Status bar
```figma
- Time : 9:41 (texte blanc, 14px)
- Indicateurs : Batterie, signal, WiFi
- Position : 20px from top
```

#### Titre
```figma
- Texte : "MonApp"
- Police : Inter Bold, 18px
- Couleur : #FFFFFF
- Position : Centré horizontalement
```

### 🧭 **Navigation**

#### Tab bar (Bottom)
```figma
Background : #FFFFFF
Hauteur : 64px
Position : Bottom de la frame
```

#### Onglets
```figma
3 onglets espacés régulièrement :
- 🏠 Home (actif) : Couleur #4F46E5
- 🔍 Search : Couleur #9CA3AF
- 👤 Profile : Couleur #9CA3AF
```

### 📄 **Contenu principal**

#### Hero section
```figma
Background : #F9FAFB
Hauteur : 200px
Marge : 16px de chaque côté
```

#### Titre principal
```figma
"Bienvenue sur MonApp"
Police : Inter Bold, 28px
Couleur : #111827
Position : 32px from top
```

#### Description
```figma
"Découvrez toutes les fonctionnalités
de notre application mobile"
Police : Inter Regular, 16px
Couleur : #6B7280
Position : 16px sous le titre
```

### 🎨 **Cartes de contenu**

#### Card 1 - Features
```figma
Background : #FFFFFF
Dimensions : 343x120px
Corner radius : 12px
Shadow : Drop shadow, opacity 10%
```

#### Icône et titre
```figma
Icône : ⭐ (24x24px, #FCD34D)
Titre : "Fonctionnalités"
Police : Inter SemiBold, 16px
Couleur : #111827
```

#### Description
```figma
"Explorez toutes les
fonctionnalités disponibles"
Police : Inter Regular, 14px
Couleur : #6B7280
```

#### Card 2 - Support
```figma
Icône : 💬 (24x24px, #10B981)
Titre : "Support"
Description : "Obtenez de l'aide
quand vous en avez besoin"
```

#### Card 3 - Settings
```figma
Icône : ⚙️ (24x24px, #8B5CF6)
Titre : "Paramètres"
Description : "Personnalisez
votre expérience"
```

## Version Desktop

### 🖥️ **Frame desktop**

#### Configuration
```figma
Frame tool (F)
Template : Desktop
Dimensions : 1440x1024px
Background : #FFFFFF
```

#### Header desktop
```figma
Background : #FFFFFF
Hauteur : 80px
Border bottom : 1px #E5E7EB
```

#### Navigation
```figma
Logo : "MonApp" (gauche)
Menu : Home, Features, Support, Contact (droite)
CTA Button : "Get Started" (bleu, droite)
```

### 📋 **Layout desktop**

#### Hero section
```figma
Background : Linear gradient #4F46E5 to #7C3AED
Hauteur : 600px
Texte centré
```

#### Titre principal
```figma
"Bienvenue sur la plateforme MonApp"
Police : Inter Bold, 56px
Couleur : #FFFFFF
Ligne hauteur : 1.2
```

#### CTA Section
```figma
2 boutons :
- "Commencer" : Primary button (#FFFFFF, #4F46E5)
- "En savoir plus" : Secondary button (transparent, #FFFFFF)
```

## Composants et styles

### 🎨 **Création de composants**

#### Bouton primaire
```figma
1. Créez un rectangle : 120x40px, corner radius 8px
2. Fill : #4F46E5
3. Text : "Bouton" (centré, #FFFFFF)
4. Effects : Drop shadow
5. Create component (Ctrl/Cmd + Alt + K)
```

#### Bouton secondaire
```figma
1. Rectangle : 120x40px, corner radius 8px
2. Fill : Transparent
3. Stroke : 2px #4F46E5
4. Text : "Bouton" (centré, #4F46E5)
5. Create component
```

### 📝 **Styles de texte**

#### Hiérarchie typographique
```figma
H1 : Inter Bold, 32px, #111827
H2 : Inter Bold, 24px, #111827
H3 : Inter SemiBold, 18px, #111827
Body : Inter Regular, 16px, #6B7280
Caption : Inter Regular, 14px, #9CA3AF
```

#### Création des styles
```figma
1. Sélectionnez le texte
2. Style panel → Create style (+)
3. Nom : "H1", "Body", etc.
4. Apply to all similar text
```

### 🎨 **Palette de couleurs**

#### Couleurs principales
```figma
Primary : #4F46E5 (Indigo 600)
Secondary : #10B981 (Emerald 500)
Accent : #FCD34D (Amber 300)
Success : #10B981 (Emerald 500)
Warning : #F59E0B (Amber 500)
Error : #EF4444 (Red 500)
```

#### Couleurs neutres
```figma
White : #FFFFFF
Gray 50 : #F9FAFB
Gray 100 : #F3F4F6
Gray 900 : #111827
Black : #000000
```

#### Création des styles de couleur
```figma
1. Assets panel → Colors
2. Create style (+)
3. Local styles : Primary, Secondary, etc.
```

## Prototypage basique

### 🔗 **Connexions simples**

#### Navigation mobile
```figma
1. Sélectionnez la tab Home
2. Prototype panel → Add interaction
3. Connect to : Home frame
4. Animation : Smart animate
5. Trigger : On click
```

#### Navigation desktop
```figma
1. Sélectionnez "Get Started" button
2. Connect to : Mobile frame
3. Animation : Slide left
4. Trigger : On click
```

### 🎬 **Animations**

#### Transitions
```figma
- Instant : Changement immédiat
- Dissolve : Fondu enchaîné
- Smart animate : Animation intelligente
- Move in : Glissement
- Push : Pousser le contenu
```

#### Durée et easing
```figma
Durée : 200-500ms
Easing : Ease out (recommandé)
Delay : 0-200ms (optionnel)
```

## Export et partage

### 📤 **Export des assets**

#### Images et icônes
```figma
1. Sélectionnez l'élément
2. Export panel → +
3. Format : PNG, SVG, PDF
4. Scale : 1x, 2x, 3x
5. Export selected
```

#### Code CSS
```figma
Inspect panel :
- Copy CSS : Pour le développement
- Copy SVG : Pour les icônes
- Copy properties : Pour les specs
```

### 🔗 **Partage du projet**

#### Options de partage
```figma
Share button → Link settings :
- Anyone with link : Vue publique
- Team only : Équipe uniquement
- Specific people : Invitations
- No access : Privé
```

#### Commentaires
```figma
Comment tool (C) :
- Clic sur un élément
- Taper le commentaire
- @mentionner quelqu'un
- Attach : Images, fichiers
```

## Optimisation et nettoyage

### 🧹 **Organisation finale**

#### Structure des calques
```figma
📱 Mobile
├── 🔒 Header (verrouillé)
├── 🏠 Home content
│   ├── Hero section
│   ├── Feature cards
│   └── Navigation
└── 🔒 Tab bar (verrouillé)
```

#### Groupement logique
```figma
Ctrl/Cmd + G : Grouper éléments liés
Nommage : Header, Navigation, Content
Ordre : Background → Content → Overlay
```

### ⚡ **Performance**

#### Optimisations
```figma
- Flatten : Aplatir les groupes inutiles
- Remove hidden : Supprimer les calques masqués
- Clean up : Supprimer les styles inutilisés
- Optimize exports : Réduire la taille des fichiers
```

## Test et validation

### 🧪 **Tests fonctionnels**

#### Responsive design
```figma
- Test mobile : 375x812
- Test tablet : 768x1024
- Test desktop : 1440x1024
- Test landscape : Rotation des frames
```

#### Interactions
```figma
- Navigation : Tous les liens fonctionnels
- Animations : Transitions fluides
- Feedback : États hover/click
- Accessibilité : Contraste des couleurs
```

### 📊 **Validation design**

#### Checklist qualité
```figma
✅ Cohérence visuelle
✅ Hiérarchie claire
✅ Espacement uniforme
✅ Couleurs harmonieuses
✅ Typographie lisible
✅ Navigation intuitive
```

#### Retours utilisateurs
```figma
- Partage avec des pairs
- Collecte des commentaires
- Itération basée sur les retours
- Documentation des décisions
```

## Documentation du projet

### 📝 **Spécifications**

#### Document technique
```figma
Page "Specs" :
- Dimensions de tous les éléments
- Couleurs hexadécimales
- Polices et tailles
- Espacement et margins
- États des composants
```

#### Guide d'utilisation
```figma
Page "Guide" :
- Comment utiliser l'app
- Navigation principale
- Fonctionnalités clés
- Règles d'interaction
```

## Sauvegarde et versionning

### 💾 **Gestion des versions**

#### Historique
```figma
File → Show version history :
- Auto-save : Toutes les 30 secondes
- Named versions : Points de sauvegarde
- Comments : Description des changements
```

#### Backup local
```figma
File → Export → Local backup :
- Format : .fig (recommandé)
- Stockage : Cloud + local
- Fréquence : Quotidienne
```

## Conclusion

Félicitations ! Vous avez créé votre **premier projet Figma** complet. Ce design simple mais fonctionnel vous a permis d'explorer les fonctionnalités essentielles de Figma.

> **Prochaines étapes :** Partagez votre création, collectez des retours, et commencez à explorer les concepts plus avancés du design UI/UX.

## Exercice final : Améliorez votre design

**Temps estimé : 60 minutes**

1. **Ajoutez des interactions** complexes (hover, animations)
2. **Créez des variantes** de composants (états disabled, loading)
3. **Testez l'accessibilité** (contraste, taille des cibles)
4. **Exportez tous les assets** nécessaires
5. **Présentez** votre design à quelqu'un

**Bonus :**
- ✅ Ajout d'un mode sombre
- ✅ Animations micro-interactions
- ✅ Design responsive avancé
- ✅ Documentation complète
- ✅ Tests utilisateurs

---

*Vous êtes maintenant prêt à explorer les principes fondamentaux du design UI/UX dans la Partie 2 !*
