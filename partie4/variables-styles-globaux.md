# Variables et styles globaux

## Variables de design

Les **variables de design** (Design Tokens) sont les **atomes** d'un design system. Elles définissent les valeurs fondamentales utilisées à travers tout le produit.

### 🎨 **Types de variables**

#### Couleurs
```figma
Primitive colors :
- Red : #FF0000
- Blue : #0070F3
- Green : #28A745

Semantic colors :
- Primary : #0070F3 (Actions principales)
- Success : #28A745 (Validation)
- Error : #DC3545 (Erreurs)

Component colors :
- Button/Primary : #0070F3
- Button/Secondary : #6C757D
- Text/Primary : #212529
```

#### Typographie
```figma
Font tokens :
- Family/Primary : Inter
- Family/Secondary : Playfair Display
- Family/Mono : Fira Code

Size tokens :
- Size/XS : 12px
- Size/SM : 14px
- Size/MD : 16px
- Size/LG : 20px
- Size/XL : 24px

Weight tokens :
- Weight/Light : 300
- Weight/Regular : 400
- Weight/Medium : 500
- Weight/Bold : 700
```

#### Espacement
```figma
Space scale :
- Space/XXS : 4px
- Space/XS : 8px
- Space/SM : 12px
- Space/MD : 16px
- Space/LG : 24px
- Space/XL : 32px
- Space/XXL : 48px
```

### 📐 **Variables dans Figma**

#### Création de variables
```figma
1. Assets panel → Variables
2. Create variable (+)
3. Define type : Color, Number, String
4. Set values for different modes
5. Apply to components and styles
```

#### Modes et thèmes
```figma
Light mode :
- Background : #FFFFFF
- Text : #212529
- Border : #E5E7EB

Dark mode :
- Background : #111827
- Text : #F9FAFB
- Border : #374151

Brand themes :
- Default : Blue primary
- Christmas : Red primary
- Summer : Yellow primary
```

## Styles globaux

### 🎨 **Color styles**

#### Système de couleurs
```figma
Palette accessible :
- Primary/50 : #EFF6FF (Light)
- Primary/500 : #3B82F6 (Main)
- Primary/900 : #1E3A8A (Dark)

États interactifs :
- Interactive/Default : #3B82F6
- Interactive/Hover : #2563EB
- Interactive/Active : #1D4ED8
- Interactive/Disabled : #9CA3AF
```

### 📝 **Text styles**

#### Hiérarchie complète
```figma
Display styles :
- Display/2XL : 72px, Bold, 1.0 line height
- Display/XL : 60px, Bold, 1.1 line height
- Display/LG : 48px, Bold, 1.1 line height

Heading styles :
- H1 : 36px, Bold, 1.2 line height
- H2 : 30px, SemiBold, 1.3 line height
- H3 : 24px, SemiBold, 1.4 line height

Body styles :
- Body/LG : 18px, Regular, 1.5 line height
- Body/MD : 16px, Regular, 1.5 line height
- Body/SM : 14px, Regular, 1.5 line height

Label styles :
- Label/LG : 16px, Medium, 1.4 line height
- Label/MD : 14px, Medium, 1.4 line height
- Label/SM : 12px, Medium, 1.4 line height
```

## Conclusion

Variables et styles globaux créent un **langage de design** cohérent. Ils permettent la **personnalisation** et la **maintenance** à l'échelle de l'entreprise.

## Exercice : Implémentez un système de variables

**Temps estimé : 60 minutes**

1. **Créez** un système de design tokens
2. **Configurez** des modes (light/dark)
3. **Appliquez** aux composants existants
4. **Testez** la cohérence globale

---

*Continuons avec la mise en place d'un design system complet.*
