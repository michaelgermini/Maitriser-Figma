# Design perceptible

## Rendre l'information accessible aux sens

Le **design perceptible** selon les WCAG garantit que toute l'information est accessible à travers différents sens et canaux de perception.

## Alternatives textuelles

### 🖼️ **Images et graphiques**

#### Images informatives
```figma
Photographies :
- alt="Portrait de Marie Dupont, CEO"
- alt="Interface de l'application mobile"
- alt="Graphique des ventes en hausse"

Illustrations fonctionnelles :
- alt="Bouton de menu hamburger"
- alt="Icône de recherche"
- alt="Flèche indiquant la direction"
```

#### Graphiques et diagrammes
```figma
Graphiques simples :
- alt="Graphique en barres montrant les ventes mensuelles"
- alt="Camembert des parts de marché"
- alt="Ligne de tendance croissante"

Graphiques complexes :
- Description longue détaillée
- Tableau de données associé
- Résumé des tendances
- Contexte d'interprétation
```

### 📹 **Contenu multimédia**

#### Vidéos
```figma
Captions :
- Synchronisées avec l'audio
- Identification des speakers
- Description des sons importants
- Ponctuation incluse

Audio descriptions :
- Narration des éléments visuels
- Descriptions d'actions
- Contexte émotionnel
- Transitions expliquées
```

#### Audio
```figma
Transcriptions :
- Texte complet de l'audio
- Horodatage optionnel
- Format téléchargeable
- Recherche possible

Indicateurs visuels :
- Visualisation des fréquences
- Indicateurs de volume
- Contrôles accessibles
```

## Contraste et couleurs

### 🎨 **Contraste des couleurs**

#### Ratios WCAG
```figma
Texte normal (≤18pt) :
- AA : 4.5:1 minimum
- AAA : 7:1 minimum

Texte large (≥18pt ou 14pt gras) :
- AA : 3:1 minimum
- AAA : 4.5:1 minimum

Éléments graphiques :
- AA : 3:1 minimum
- Contraste fonctionnel
```

#### Calcul du contraste
```figma
Outils de mesure :
- Colour Contrast Analyser
- Stark plugin
- Browser dev tools
- Online calculators

Applications :
- Couleurs de police sur fond
- Bordures et contours
- Icônes et graphiques
- États interactifs
```

### 🚫 **Pas de couleur seule**

#### Information non visuelle
```figma
Erreurs de formulaire :
- Message textuel + couleur rouge
- Icône d'erreur + description
- Position claire dans le formulaire

Navigation :
- Couleur + forme d'icône
- Texte + couleur
- Position + indication visuelle

Graphiques :
- Couleur + pattern (rayures, points)
- Étiquettes textuelles
- Légendes explicites
```

## Adaptabilité du contenu

### 📱 **Design responsive accessible**

#### Texte redimensionnable
```figma
Support du zoom :
- 200% sans scroll horizontal
- Layout adaptatif
- Contenu lisible
- Navigation accessible

Implementation :
- Unités relatives (rem, em)
- Viewport meta tag
- Flexible layouts
- Touch targets 44px minimum
```

#### Reflow du contenu
```figma
Single column à 320px :
- Contenu linéaire
- Navigation accessible
- Pas de perte d'information
- Scroll vertical naturel

Mobile-first approach :
- Contenu prioritaire visible
- Actions importantes accessibles
- Navigation simplifiée
```

### 🔊 **Alternatives sensorielles**

#### Information critique
```figma
Status messages :
- Texte descriptif
- Icône explicative
- Position claire
- Persistance appropriée

Actions importantes :
- Confirmation textuelle
- Feedback visuel
- Son optionnel
- Undo possibility
```

## Conclusion

Le **design perceptible** garantit que **tous les utilisateurs** peuvent accéder à l'information, quel que soit leur mode de perception ou leurs capacités sensorielles.

## Exercice : Améliorez la perceptibilité

**Temps estimé : 60 minutes**

1. **Auditez** le contraste de votre design
2. **Ajoutez** du texte alternatif à toutes les images
3. **Testez** le zoom 200%
4. **Vérifiez** l'absence de couleur seule
5. **Validez** avec un screen reader

---

*Continuons avec le design utilisable.*
