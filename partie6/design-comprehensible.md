# Design compréhensible

## Contenu et navigation clairs

Le **design compréhensible** garantit que le contenu et la navigation sont clairs, prévisibles et compréhensibles pour tous les utilisateurs.

## Langue et lisibilité

### 🌍 **Langue du contenu**

#### Déclaration de langue
```figma
HTML lang attribute :
- <html lang="fr">
- <span lang="en">English content</span>
- <div lang="ar" dir="rtl">Arabic content</div>

Implementation :
- Langue principale de la page
- Changements de langue indiqués
- Contenu généré avec la bonne langue
- Métadonnées de recherche
```

#### Vocabulaire accessible
```figma
Termes simples :
- "Se connecter" au lieu de "S'authentifier"
- "Panier" au lieu de "Caddie"
- "Rechercher" au lieu de "Query"

Explications fournies :
- Abréviations expliquées
- Termes techniques définis
- Contexte culturel clarifié
```

### 📖 **Structure du contenu**

#### Hiérarchie des headings
```figma
Structure logique :
- H1 : Titre principal (1 par page)
- H2 : Sections principales
- H3 : Sous-sections
- H4-H6 : Niveaux inférieurs

Implementation :
- Pas de skipping de niveaux
- Headings descriptifs
- Structure cohérente
- Table des matières (si applicable)
```

#### Contenu scannable
```figma
Facilitation de lecture :
- Paragraphes courts (3-5 lignes)
- Listes pour les étapes
- Texte en gras pour les mots-clés
- Espacement généreux

Visual hierarchy :
- Taille de police appropriée
- Contraste suffisant
- Groupement logique
- Progression naturelle
```

## Navigation prévisible

### 🧭 **Comportement cohérent**

#### Navigation identique
```figma
Structure répétée :
- Logo en haut à gauche
- Menu principal horizontal
- Recherche en haut à droite
- Footer avec liens légaux

Consistency across pages :
- Même position des éléments
- Mêmes libellés
- Mêmes interactions
- Même design visuel
```

#### Fonctionnalités prévisibles
```figma
Liens et boutons :
- Libellés descriptifs
- Actions attendues
- États visuels clairs
- Feedback approprié

Formulaires :
- Labels explicites
- Instructions claires
- Validation progressive
- Messages d'erreur utiles
```

### ⚠️ **Gestion des erreurs**

#### Messages d'erreur
```figma
Critères de qualité :
- Spécifiques : "Email invalide" vs "Erreur"
- Actionables : "Utilisez format@domaine.com"
- Position : Proche du champ concerné
- Persistance : Visible jusqu'à correction

Multiple errors :
- Summary en haut de la page
- Individual error messages
- Focus management automatique
- Progress indication
```

#### Prévention des erreurs
```figma
Confirmation avant actions :
- Actions destructives (suppression)
- Changements majeurs (déconnexion)
- Process longs (inscription)

Suggestions et aide :
- Placeholder examples
- Format hints
- Auto-completion
- Validation en temps réel
```

## Conclusion

Le **design compréhensible** assure que les utilisateurs peuvent **naviguer** et **comprendre** le contenu sans confusion, quelles que soient leurs capacités cognitives ou linguistiques.

## Exercice : Améliorez la compréhensibilité

**Temps estimé : 60 minutes**

1. **Vérifiez** la hiérarchie des headings
2. **Simplifiez** le vocabulaire
3. **Testez** la navigation prévisible
4. **Améliorez** les messages d'erreur
5. **Validez** avec des utilisateurs variés

---

*Terminons avec le design robuste.*
