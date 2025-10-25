# Création de textes et typographies avancées

## Introduction à la typographie

La **typographie** est l'art et la technique de l'arrangement des caractères. Dans Figma, elle devient un outil puissant pour créer des **hiérarchies visuelles** claires et des **expériences de lecture** optimales.

## Bases de la typographie dans Figma

### 📝 **Outil Texte**

#### Création de texte
```figma
Outil Texte (T) :
- Clic simple : Créer du texte
- Glisser : Zone de texte avec largeur fixe
- Double-clic sur texte existant : Édition
- Shift + T : Basculer entre outils

Types de texte :
- Point text : Texte simple, largeur auto
- Area text : Zone définie, retour à la ligne
- Path text : Texte sur un tracé (avancé)
```

#### Propriétés de base
```figma
Font family : Inter, Roboto, Helvetica, etc.
Font style : Regular, Italic, Bold, etc.
Font size : 8px à 1024px
Font weight : 100 (Thin) à 900 (Black)

Text decoration :
- Underline : Soulignement
- Strikethrough : Barré
- Case : Uppercase, Lowercase, Title Case
```

### 🎨 **Mise en forme avancée**

#### Caractères et paragraphes
```figma
Character formatting :
- Font family, size, weight
- Color, opacity
- Letter spacing, line height
- Baseline shift, superscript

Paragraph formatting :
- Alignment : Left, Center, Right, Justify
- Indentation : First line, left, right
- Spacing : Before, after paragraphs
- Bullets and numbering
```

#### Styles de caractères
```figma
Quick styles :
- Bold (Ctrl/Cmd + B)
- Italic (Ctrl/Cmd + I)
- Underline (Ctrl/Cmd + U)
- Strikethrough (Ctrl/Cmd + Shift + X)

Advanced formatting :
- All caps (Ctrl/Cmd + Shift + K)
- Small caps (Ctrl/Cmd + Shift + H)
- Superscript/Subscript (Ctrl/Cmd + Shift + +/-)
```

## Hiérarchie typographique

### 📏 **Échelle typographique**

#### Système modulaire
```figma
Base scale (16px) :
- Small : 12px (0.75x)
- Body : 16px (1x)
- Large : 20px (1.25x)
- H3 : 24px (1.5x)
- H2 : 32px (2x)
- H1 : 48px (3x)
- Display : 64px (4x)

Golden ratio scale :
- Multiplier : 1.618
- More organic progression
- Better visual harmony
```

#### Application contextuelle
```figma
Desktop hierarchy :
- Display : 64-96px
- H1 : 48-64px
- H2 : 32-48px
- Body : 16-20px
- Caption : 14-16px

Mobile hierarchy :
- Display : 48-64px
- H1 : 32-48px
- H2 : 24-32px
- Body : 14-16px
- Caption : 12-14px
```

### 🎯 **Optimisation de la lisibilité**

#### Line height (interlignage)
```figma
Optimal ratios :
- Headlines : 1.0 - 1.2 (tight)
- Body text : 1.4 - 1.6 (comfortable)
- Captions : 1.2 - 1.4 (readable)

Applications :
- Long text : 1.5 - 1.6
- Short text : 1.2 - 1.4
- Display text : 1.0 - 1.1
```

#### Line length (largeur de ligne)
```figma
Optimal character count :
- Print : 45-75 characters per line
- Web : 50-75 characters per line
- Mobile : 30-50 characters per line

Implementation :
- Container width : 600-800px desktop
- Text constraints : Max-width property
- Responsive adaptation
```

#### Letter spacing (crénage)
```figma
Contextual spacing :
- Headlines : -0.02em to 0.02em
- Body text : 0em to 0.01em
- Small text : 0.02em to 0.05em
- Display text : -0.05em to -0.02em

Font-specific adjustments :
- Tight fonts (Inter) : Slightly positive
- Loose fonts (Georgia) : Slightly negative
- Condensed fonts : Increased spacing
```

## Typographie avancée

### 🔤 **Variables de polices**

#### OpenType features
```figma
Ligatures :
- fi, fl, ff : Connected letters
- Automatic activation
- Better readability

Stylistic sets :
- Alternative character designs
- Contextual variations
- Brand-specific styles

Small caps :
- Reduced capital letters
- Consistent x-height
- Elegant headings
```

#### Font variations
```figma
Variable fonts :
- Weight axis : 300-700
- Width axis : Condensed to Extended
- Slant axis : Roman to Italic
- Optical size : Display to Caption

Implementation :
- CSS font-variation-settings
- Figma variable support
- Responsive typography
```

### 📱 **Typographie responsive**

#### Fluid typography
```figma
CSS clamp() :
clamp(min, preferred, max)
- Min : Minimum size
- Preferred : Ideal size at viewport
- Max : Maximum size

Example :
font-size: clamp(16px, 2vw + 1rem, 24px)
- 16px minimum
- Scales with viewport
- 24px maximum
```

#### Viewport-based scaling
```figma
Responsive units :
- 1vw : 1% of viewport width
- 1vh : 1% of viewport height
- 1vmin : 1% of smaller dimension
- 1vmax : 1% of larger dimension

Implementation :
- Root font size : 16px base
- Scale factors : 1.2, 1.4, 1.6, 1.8
- Breakpoint adjustment
```

### 🌍 **Typographie multilingue**

#### Character support
```figma
Latin scripts :
- English, French, Spanish
- German, Italian, Portuguese
- Special characters : àáâãäå, ñ, ç

Non-Latin scripts :
- Cyrillic : Russian, Ukrainian
- Arabic : RTL languages
- CJK : Chinese, Japanese, Korean
- Indic : Hindi, Bengali, Tamil
```

#### Right-to-left (RTL)
```figma
Layout considerations :
- Text alignment : Right-aligned
- Icon positioning : Mirrored
- Navigation order : Reversed
- Reading flow : Right to left

Implementation :
- Direction : RTL in Figma
- Character order : Proper glyph rendering
- Interface adaptation
```

## Effets typographiques

### ✨ **Effets visuels**

#### Text shadows
```figma
Drop shadow :
- X, Y offset
- Blur radius
- Color and opacity
- Multiple shadows possible

Applications :
- Depth and hierarchy
- Accessibility enhancement
- Brand styling
- Vintage effects
```

#### Text outlines
```figma
Stroke properties :
- Weight : 1-10px
- Color : Contrasting colors
- Position : Inside, Center, Outside
- Line cap : Rounded, square

Use cases :
- Display text
- Logo typography
- High contrast needs
- Special effects
```

#### Text gradients
```figma
Linear gradients :
- Direction : 0° to 360°
- Color stops : 2+ colors
- Opacity variations
- Position controls

Radial gradients :
- Center point
- Edge colors
- Smooth transitions
- Depth effects
```

### 🎨 **Styles de texte créatifs**

#### Outline text
```figma
Technique :
- Duplicate text layer
- Bottom layer : Fill with background color
- Top layer : Stroke only, no fill
- Slight offset for depth

Applications :
- Headlines
- Logo design
- Posters
- Display typography
```

#### Knockout text
```figma
Background image text :
- Background image layer
- Text layer with background blend mode
- Color overlay for contrast
- Maintains readability

Implementation :
- Blend mode : Screen, Multiply
- Opacity adjustment
- Background positioning
```

## Mise en page typographique

### 📄 **Zones de texte**

#### Auto-resize behavior
```figma
Width and height :
- Manual : Fixed dimensions
- Auto-width : Adapts to content
- Auto-height : Grows vertically
- Auto : Fully responsive

Applications :
- Buttons : Auto-width
- Labels : Auto-width
- Articles : Auto-height
- Comments : Auto
```

#### Text constraints
```figma
Maximum dimensions :
- Max width : Prevents over-wide text
- Max height : Scrollable content
- Min width : Ensures readability
- Min height : Consistent sizing

Responsive containers :
- Padding : Internal spacing
- Margins : External spacing
- Border : Visual separation
```

### 🔗 **Liaisons et connexions**

#### Text-to-shape connections
```figma
Connector lines :
- Smart connections
- Automatic routing
- Style consistency
- Dynamic updates

Applications :
- Flowcharts
- Process diagrams
- Organizational charts
- Mind maps
```

#### Text on paths
```figma
Curved text :
- Text on circle
- Text on wave
- Text on custom paths
- Rotation and positioning

Implementation :
- Create path with pen tool
- Type on path tool
- Adjust start/end points
- Fine-tune spacing
```

## Accessibilité typographique

### ♿ **Design inclusif**

#### Contraste des couleurs
```figma
WCAG guidelines :
- Normal text : 4.5:1 minimum
- Large text (18pt+) : 3:1 minimum
- Small text (14pt-) : 7:1 minimum

Tools :
- Stark contrast checker
- Color contrast analyzer
- Built-in accessibility tools
```

#### Taille de police accessible
```figma
Minimum sizes :
- Body text : 14px minimum
- Mobile : 16px recommended
- Interactive elements : 16px minimum
- Touch targets : 44px minimum

Scaling support :
- Browser zoom : 200% without horizontal scroll
- Text scaling : Relative units (rem, em)
- User preferences : Respect system settings
```

### 🔊 **Support screen reader**

#### Semantic structure
```figma
Heading hierarchy :
- H1 : Main title (one per page)
- H2-H6 : Subsections (logical order)
- No skipping levels
- Descriptive text

Text alternatives :
- Decorative text : Empty alt text
- Logo text : Company name
- Icon text : Functional description
```

#### Screen reader optimization
```figma
Best practices :
- Descriptive link text
- Form labels and instructions
- Error message clarity
- Status updates
- Live region announcements

Testing :
- Screen reader simulation
- Keyboard navigation
- Voice control compatibility
```

## Performance typographique

### ⚡ **Optimisation des polices**

#### Font loading
```figma
Loading strategies :
- Preload critical fonts
- Fallback fonts defined
- Font-display : swap, optional, fallback
- Web font optimization

Performance impact :
- File size : WOFF2 compression
- Number of variants : Minimal sets
- Character subsets : Latin only if needed
```

#### Fallback fonts
```figma
System font stack :
- System fonts : -apple-system, BlinkMacSystemFont
- Fallback : Segoe UI, Roboto, sans-serif
- Generic : serif, sans-serif, monospace

Implementation :
font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
```

## Applications créatives

### 🎨 **Typographie expressive**

#### Display typography
```figma
Large-scale text :
- Hero headlines : 64px - 120px
- Impact typography
- Brand statements
- Call-to-action text

Techniques :
- Custom letter spacing
- Mixed font weights
- Color overlays
- Background integration
```

#### Typography art
```figma
Creative applications :
- Logo design
- Poster typography
- Book covers
- Magazine layouts
- Social media graphics

Tools :
- Text on path
- 3D effects
- Color gradients
- Shape integration
```

### 📊 **Data visualization**

#### Typography in charts
```figma
Chart labels :
- Data labels : Clear, readable
- Axis labels : Consistent sizing
- Legends : Hierarchical sizing
- Annotations : Contextual information

Implementation :
- Font hierarchy
- Color coding
- Positioning
- Responsive scaling
```

#### Infographic text
```figma
Information design :
- Hierarchy levels
- Reading flow
- Visual emphasis
- Data comprehension

Best practices :
- Scannable content
- Visual cues
- Consistent terminology
- Progressive disclosure
```

## Conclusion

La typographie dans Figma est un **outil de communication** puissant. Bien maîtrisée, elle guide l'utilisateur, renforce le message, et crée des expériences mémorables.

> **Rappel :** La typographie n'est pas seulement **belle**, elle doit être **fonctionnelle** et **accessible**.

## Exercice : Créez une typographie expressive

**Temps estimé : 120 minutes**

1. **Analysez** la typographie d'un site web existant
2. **Créez** une échelle typographique cohérente
3. **Expérimentez** avec des effets avancés
4. **Testez** l'accessibilité et la lisibilité
5. **Documentez** vos principes typographiques

**Bonus :**
- ✅ Système de typographie responsive
- ✅ Variables de polices optimisées
- ✅ Tests d'accessibilité complets
- ✅ Performance optimisée
- ✅ Guidelines documentées

---

*Dans le prochain chapitre, nous explorerons les techniques avancées de mise en page.*
