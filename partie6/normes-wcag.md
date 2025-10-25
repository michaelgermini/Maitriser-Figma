# Introduction aux normes WCAG

## WCAG 2.1 : Standards d'accessibilité

Les **WCAG 2.1** (Web Content Accessibility Guidelines) sont les standards internationaux pour l'accessibilité du web, développés par le **W3C**.

## Les 4 principes fondamentaux

### 🔍 **1. Perceivable (Perceptible)**

#### Texte alternatif
```figma
Images informatives :
- alt="Graphique des ventes Q4 2023"
- alt="Bouton de validation du formulaire"
- alt="Logo de l'entreprise"

Images décoratives :
- alt="" (vide)
- role="presentation"
- aria-hidden="true"

Graphiques complexes :
- Description longue détaillée
- Tableaux de données
- Légendes explicatives
```

#### Multimédia
```figma
Vidéos :
- Captions synchronisées
- Audio descriptions
- Transcriptions complètes

Audio :
- Transcriptions textuelles
- Indicateurs visuels des sons
- Contrôles de volume clairs
```

#### Adaptabilité
```figma
Responsive design :
- Texte redimensionnable (200%)
- Layouts adaptatifs
- Contenu linéaire
- Navigation claire

Alternatives :
- Version texte des infographies
- Résumés pour les vidéos
- Descriptions pour les graphiques
```

### 🎯 **2. Operable (Utilisable)**

#### Navigation clavier
```figma
Tab order logique :
- Navigation → Contenu → Footer
- Skip links pour le contenu principal
- Focus visible sur tous les éléments
- Raccourcis clavier pour les menus

Gestion du focus :
- Focus indicators (2px outline minimum)
- Pas de focus trap
- Retour au focus après fermeture modale
- Focus management automatique
```

#### Timing et interruptions
```figma
Pas de timeout automatique :
- Sessions préservées
- Contenu sauvegardé automatiquement
- Confirmation avant fermeture

Animations contrôlables :
- Bouton pause/stop
- Réduction des mouvements
- Respect des préférences système
- prefers-reduced-motion
```

### 📚 **3. Understandable (Compréhensible)**

#### Langue et lisibilité
```figma
Langue du contenu :
- lang="fr" dans le HTML
- Changement de langue indiqué
- Abréviations expliquées

Structure claire :
- Headings hiérarchiques (H1-H6)
- Listes pour les étapes
- Instructions avant les formulaires
- Messages d'erreur explicites
```

#### Prédictibilité
```figma
Comportement cohérent :
- Navigation identique sur toutes les pages
- Fonctionnalités prévisibles
- Pas de changements de contexte inattendus
- États des composants clairs
```

### 🔧 **4. Robust (Robuste)**

#### Compatibilité
```figma
Code valide :
- HTML sémantique
- ARIA attributes appropriés
- Pas d'erreurs de validation
- Support des technologies d'assistance

Future-proof :
- Progressive enhancement
- Graceful degradation
- Tests cross-browser
- Support des mises à jour
```

## Niveaux de conformité

### 📊 **Niveau A (Minimum)**
```figma
Critères de base :
- Contraste 3:1 pour texte large
- Texte alternatif pour images
- Navigation clavier basique
- Pas de contenu clignotant

Usage : Sites personnels, prototypes
Risque : Non conforme légalement
```

### 📈 **Niveau AA (Standard)**
```figma
Critères étendus :
- Contraste 4.5:1 pour texte normal
- Navigation clavier complète
- Formulaires avec labels
- Messages d'erreur descriptifs

Usage : Sites professionnels, e-commerce
Conforme : La plupart des législations
```

### 🎯 **Niveau AAA (Maximum)**
```figma
Critères stricts :
- Contraste 7:1 pour texte normal
- Pas de contenu en mouvement
- Contexte enrichi
- Support étendu des langues

Usage : Sites gouvernementaux, institutions
Challenge : Peut limiter la créativité
```

## Outils de test

### 🛠️ **Tests automatisés**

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

#### Outils web
```figma
Lighthouse :
- Accessibility audit
- Performance impact
- SEO considerations
- Best practices

axe DevTools :
- Extension navigateur
- Tests automatisés
- Reporting détaillé
- Violation explanations

WAVE :
- Analyse visuelle
- Erreurs et alertes
- Suggestions de correction
- Export de rapports
```

## Conclusion

Les **normes WCAG 2.1** sont la **référence mondiale** pour l'accessibilité web. Elles garantissent que le contenu est accessible à tous, indépendamment des capacités ou des technologies utilisées.

## Exercice : Audit WCAG

**Temps estimé : 60 minutes**

1. **Analysez** un site avec Lighthouse Accessibility
2. **Testez** la navigation clavier complète
3. **Vérifiez** le contraste de toutes les couleurs
4. **Évaluez** les images et leur texte alternatif
5. **Créez** un plan de correction prioritaire

---

*Continuons avec le design perceptible.*
