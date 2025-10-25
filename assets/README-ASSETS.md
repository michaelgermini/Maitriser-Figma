# 🎨 Assets et Ressources Téléchargeables

Ce dossier contient tous les **assets téléchargeables** du livre "Maîtriser Figma (2025)". Organisez votre téléchargement selon vos besoins.

## 📁 Structure des assets

```
assets/
├── 📝 code-examples/          # Exemples de code
│   ├── css/                   # CSS généré par Figma
│   ├── react/                 # Composants React
│   ├── animations/            # Code d'animation
│   └── scripts/               # Scripts et plugins
├── 🎨 figma-files/           # Templates Figma
├── 📱 project-templates/     # Templates de projets
└── 📖 README-ASSETS.md       # Ce guide
```

## 💻 Exemples de code

### CSS Généré par Figma
- **[buttons.css](./code-examples/css/buttons.css)** : Système de boutons complet
- **[cards.css](./code-examples/css/cards.css)** : Système de cartes (produit, article, KPI)
- **[responsive.css](./code-examples/css/responsive.css)** : Layouts responsive
- **[animations.css](./code-examples/animations/figma-animations.css)** : Animations et transitions

### Composants React
- **[Button.jsx](./code-examples/react/Button.jsx)** : Composant bouton avec variants
- **[Card.jsx](./code-examples/react/Card.jsx)** : Composants de cartes spécialisées
- **[Button.css](./code-examples/react/Button.css)** : Styles CSS Modules

### Scripts et Plugins
- **[figma-plugin.js](./code-examples/scripts/figma-plugin.js)** : Exemple de plugin Figma
- **[automation.js](./code-examples/scripts/automation.js)** : Scripts d'automatisation

## 🎨 Templates Figma

### Templates de design system
- **[design-system-template.figma](./figma-files/design-system-template.figma)** : Système de design complet
- **[component-library.figma](./figma-files/component-library.figma)** : Bibliothèque de composants

### Templates de projets
- **[mobile-app.figma](./project-templates/mobile-app.figma)** : Template application mobile
- **[dashboard.figma](./project-templates/dashboard.figma)** : Template dashboard administrateur
- **[ecommerce-site.figma](./project-templates/ecommerce-site.figma)** : Template site e-commerce

## 🚀 Utilisation des assets

### 1. Téléchargement
```bash
# Clonez ou téléchargez le dossier assets/
git clone [repository-url]/assets
# ou téléchargez individuellement les fichiers
```

### 2. Intégration dans Figma
```figma
Templates :
1. Importez le fichier .figma
2. Dupliquez dans votre workspace
3. Personnalisez selon votre marque
4. Utilisez comme base pour vos projets

Composants :
1. Copiez les composants
2. Collez dans vos fichiers
3. Adaptez les styles
4. Connectez les interactions
```

### 3. Code dans vos projets
```javascript
// React
import Button from './components/Button';
import './styles/buttons.css';

// CSS
@import './figma-generated/buttons.css';

// Animations
import './animations/figma-animations.css';
```

## 📚 Référence par chapitre

### Partie 1 : Premiers pas
- **Template premier projet** : [mobile-app.figma](./project-templates/mobile-app.figma)
- **CSS de base** : [buttons.css](./code-examples/css/buttons.css)
- **Composant React** : [Button.jsx](./code-examples/react/Button.jsx)

### Partie 2 : Principes fondamentaux
- **Palette de couleurs** : Intégrée dans tous les templates
- **Typographie** : Styles dans design-system-template.figma
- **Animations de base** : [figma-animations.css](./code-examples/animations/figma-animations.css)

### Partie 3 : Création et manipulation
- **Auto-layout** : Exemples dans project-templates/
- **Composants** : component-library.figma
- **Système de cartes** : [cards.css](./code-examples/css/cards.css)

### Partie 4 : Design systems
- **Design system complet** : design-system-template.figma
- **Variables CSS** : code-examples/css/
- **Plugin d'automatisation** : [figma-plugin.js](./code-examples/scripts/figma-plugin.js)

### Partie 5 : Prototypage
- **Animations avancées** : figma-animations.css
- **Interactions** : Exemples dans tous les templates
- **Micro-interactions** : Composants React avec animations

### Partie 6 : Accessibilité
- **Template accessible** : mobile-app.figma (WCAG compliant)
- **Contraste et couleurs** : Styles dans design-system-template.figma

### Partie 10 : Projets pratiques
- **Projet zenTask** : Basé sur mobile-app.figma
- **Projet Beblio** : Template accessible avec contrast élevé
- **Dashboard admin** : dashboard.figma template

## 🔧 Outils et logiciels requis

### Pour les templates Figma
- **Figma Desktop** (recommandé) ou navigateur web
- Compte Figma (gratuit ou professionnel)
- Connexion internet pour la collaboration

### Pour le code
- **Éditeur de code** : VS Code, Sublime Text, etc.
- **Node.js** (pour React)
- **Git** (pour version control)

### Pour l'optimisation
- **ImageOptim** (compression images)
- **SVGOMG** (optimisation SVG)
- **PostCSS** (CSS optimization)

## 📞 Support et contributions

### Problèmes ou questions
- **Issues** : Créez une issue sur GitHub
- **Discussions** : Forum de la communauté
- **Email** : support@maitriserfigma.com

### Contributions
```bash
# Fork le repository
git fork https://github.com/maitriser-figma/assets

# Clonez votre fork
git clone https://github.com/votre-username/assets

# Créez une branche
git checkout -b feature/nouvelle-fonctionnalite

# Committez vos changements
git commit -m "Ajoute nouvelle fonctionnalité"

# Push vers votre fork
git push origin feature/nouvelle-fonctionnalite

# Créez une Pull Request
```

## 📄 Licence

Ces assets sont distribués sous licence **MIT** :
- ✅ Utilisation commerciale autorisée
- ✅ Modification autorisée
- ✅ Distribution autorisée
- 📝 Attribution requise

```
MIT License

Copyright (c) 2025 Maîtriser Figma

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

## 🆕 Mises à jour

### Version 1.0 (Octobre 2025)
- Templates de design system
- Exemples de code CSS et React
- Templates de projets mobiles
- Scripts d'automatisation

### Version 1.1 (Prévue)
- Templates desktop
- Composants Vue.js
- Animations avancées
- Tests automatisés

---

**🎯 Objectif** : Ces assets sont conçus pour **accélérer votre workflow** et vous aider à **créer des designs de qualité professionnelle** avec Figma.

**💡 Astuce** : Commencez par explorer les templates, puis adaptez les exemples de code à vos besoins spécifiques.
