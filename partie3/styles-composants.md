# Styles et composants

## Introduction aux styles

Les **styles** dans Figma sont des **variables de design** qui garantissent la cohérence visuelle à travers tout votre projet. Ils sont la base d'un design system efficace.

## Système de styles

### 🎨 **Styles de couleurs**

#### Création et gestion
```figma
1. Sélectionnez un objet avec une couleur
2. Color panel → Create style (+)
3. Name : Primary/500, Gray/100, etc.
4. Apply to selection
5. Global application : Right-click → Apply style

Organization :
- Local styles : Project-specific
- Team library : Shared across projects
- Published styles : Community sharing
```

#### Palette cohérente
```figma
Color tokens :
- Brand colors : Primary, Secondary, Accent
- Semantic colors : Success, Warning, Error
- Neutral colors : Gray scale (50-900)
- Background colors : Surface variations

Naming convention :
- Primary/50 (lightest)
- Primary/500 (main)
- Primary/900 (darkest)
- Error/light, Error/main, Error/dark
```

#### Applications avancées
```figma
Contextual colors :
- Text on primary background
- Borders and dividers
- Interactive states
- Focus indicators

Theme variations :
- Light theme styles
- Dark theme styles
- High contrast styles
```

### 📝 **Styles de texte**

#### Hiérarchie typographique
```figma
Style creation :
1. Sélectionnez le texte formaté
2. Text panel → Create style (+)
3. Properties : Font, size, weight, spacing
4. Apply to all similar text

Hierarchy levels :
- Display : 64px, bold, tight spacing
- H1 : 48px, bold, 1.2 line height
- H2 : 32px, semibold, 1.3 line height
- Body : 16px, regular, 1.5 line height
- Caption : 14px, medium, 1.4 line height
- Small : 12px, regular, 1.3 line height
```

#### Advanced typography
```figma
Text properties :
- Font family : Primary, secondary, mono
- Font weight : 300, 400, 500, 600, 700
- Font size : 12px to 96px
- Line height : 1.0 to 2.0
- Letter spacing : -0.02em to 0.1em
- Paragraph spacing : 0px to 32px

Responsive text :
- Auto-resize : Width and height
- Hug contents : Minimum viable size
- Fill container : Full width adaptation
```

#### Text style variants
```figma
State variations :
- Default text style
- Hover text style
- Focus text style
- Disabled text style

Context variations :
- On light background
- On dark background
- On colored background
- High contrast mode
```

### 🎯 **Styles d'effets**

#### Shadow system
```figma
Elevation levels :
- Level 1 : Subtle shadow (2px, 10% opacity)
- Level 2 : Medium shadow (4px, 15% opacity)
- Level 3 : Strong shadow (8px, 20% opacity)
- Level 4 : Dramatic shadow (16px, 25% opacity)

Applications :
- Cards : Level 1-2
- Modals : Level 3-4
- Tooltips : Level 1
- Floating buttons : Level 2-3
```

#### Blur effects
```figma
Background blur :
- Light blur (2px) : Subtle depth
- Medium blur (8px) : Privacy
- Strong blur (16px) : Backdrop

Layer blur :
- Motion blur : Speed indication
- Gaussian blur : Softening
- Radial blur : Focus effects
```

## Composants avancés

### 🧩 **Structure des composants**

#### Component types
```figma
Master components :
- Source of truth
- Define variants and properties
- Live in component page
- Push updates to instances

Component instances :
- Copies of master components
- Can override properties
- Update when master changes
- Can be detached if needed

Variants :
- Different versions of same component
- Button : Primary, Secondary, Tertiary
- Card : Default, Featured, Compact
```

### 🔄 **Propriétés des composants**

#### Property types
```figma
Boolean properties :
- Visible/Hidden states
- Enabled/Disabled
- Expanded/Collapsed

Text properties :
- Button text
- Label content
- Placeholder text

Instance swap :
- Icon variants
- Avatar types
- Image options

Number properties :
- Border radius
- Spacing values
- Opacity levels
```

#### Interactive components
```figma
Hover states :
- Color changes
- Size adjustments
- Shadow elevation
- Content reveal

Focus states :
- Outline indicators
- Background changes
- Text highlighting
- Keyboard navigation

Press states :
- Scale animations
- Position shifts
- Visual feedback
- Touch response
```

### 🎨 **Variants et états**

#### Button variants
```figma
Primary button :
- Default : Blue background, white text
- Hover : Darker blue, slight scale
- Focus : Blue outline, keyboard visible
- Disabled : Gray background, low opacity
- Loading : Spinner, disabled interaction

Secondary button :
- Default : White background, blue border
- Hover : Blue background, white text
- Focus : Blue outline, thicker border
- Disabled : Gray border, gray text
```

#### Form components
```figma
Input field variants :
- Default : Clean border, placeholder
- Focus : Blue border, label elevation
- Error : Red border, error message
- Success : Green border, checkmark
- Disabled : Gray background, no border

States :
- Empty : Placeholder visible
- Filled : Value displayed
- Invalid : Error styling
- Valid : Success styling
```

## Design system avancé

### 📚 **Bibliothèques partagées**

#### Team libraries
```figma
Setup process :
1. Create team library file
2. Organize components and styles
3. Publish to team
4. Enable in other files

Benefits :
- Consistency across projects
- Centralized updates
- Version control
- Usage analytics
```

#### Component lifecycle
```figma
Planning phase :
- Research user needs
- Define component scope
- Create specifications

Design phase :
- Sketch initial concepts
- Create pixel-perfect versions
- Test with users

Development phase :
- Create variants and states
- Define properties
- Document usage

Maintenance phase :
- Monitor usage
- Collect feedback
- Iterate and improve
```

### 🔧 **Outils de développement**

#### Inspect panel
```figma
Code generation :
- CSS properties
- iOS Swift code
- Android XML
- React/HTML
- Flutter/Dart

Asset export :
- PNG, JPG, SVG formats
- Multiple scales (1x, 2x, 3x)
- Optimized file sizes
- Batch export
```

#### Developer handoff
```figma
Documentation requirements :
- Component usage examples
- Code snippets
- Property definitions
- Responsive behavior
- Accessibility notes

Tools :
- Figma inspect
- Storybook integration
- Zeroheight documentation
- InVision DSM
```

## Patterns et templates

### 📱 **Common UI patterns**

#### Navigation patterns
```figma
Top navigation :
- Logo, menu items, user menu
- Sticky behavior
- Mobile hamburger
- Dropdown submenus

Side navigation :
- Vertical menu structure
- Collapsible sections
- Active indicators
- Mobile slide-out

Bottom navigation :
- Mobile-first approach
- Icon + label tabs
- 3-5 items maximum
- Touch-friendly
```

#### Layout patterns
```figma
Grid layouts :
- Product cards
- Article lists
- Image galleries
- Dashboard widgets

List patterns :
- Vertical lists with actions
- Expandable sections
- Search results
- Navigation menus

Form patterns :
- Single column forms
- Multi-step wizards
- Inline forms
- Filter forms
```

### 🎯 **Template systems**

#### Page templates
```figma
Landing page template :
- Hero section (full-width image)
- Features grid (3-4 columns)
- Testimonials carousel
- CTA section (centered)
- Footer (site links)

Dashboard template :
- Sidebar navigation
- Header with search
- Main content area
- Widget grid system
- Quick actions panel
```

#### Component templates
```figma
Card templates :
- Product card (image, title, price, CTA)
- Article card (image, title, excerpt, author)
- User card (avatar, name, role, actions)
- Stats card (metric, trend, comparison)

Button templates :
- Primary, secondary, tertiary variants
- Icon buttons (only icon)
- Text buttons (only text)
- Floating action buttons
```

## Performance et scalabilité

### ⚡ **Optimisation des composants**

#### Component efficiency
```figma
Best practices :
- Minimal nesting levels
- Appropriate variant count
- Clear property definitions
- Consistent naming

Performance metrics :
- Component load time
- File size impact
- Update propagation speed
- Team collaboration ease
```

#### Asset optimization
```figma
Image components :
- Optimized file formats
- Appropriate resolutions
- Lazy loading considerations
- Accessibility alternatives

Icon components :
- SVG optimization
- Consistent sizing
- Proper color inheritance
- Performance testing
```

## Tests et validation

### 🧪 **Component testing**

#### Usability testing
```figma
Test scenarios :
- Component discovery
- Interaction clarity
- State transitions
- Error handling
- Mobile responsiveness

Methods :
- A/B testing
- User interviews
- Heatmap analysis
- Click tracking
```

#### Accessibility testing
```figma
WCAG compliance :
- Color contrast ratios
- Keyboard navigation
- Screen reader compatibility
- Focus management
- Alternative text

Tools :
- Stark plugin
- Accessibility checker
- Screen reader testing
- Manual keyboard testing
```

### 📊 **Analytics et metrics**

#### Usage analytics
```figma
Team library metrics :
- Component usage frequency
- Most popular variants
- Update impact analysis
- Collaboration patterns

Design metrics :
- Consistency score
- Accessibility compliance
- Performance indicators
- User satisfaction
```

## Études de cas

### 🎨 **Material Design 3**

#### Component system
```figma
Foundation :
- Design tokens (color, typography, spacing)
- Component library (50+ components)
- Layout system (responsive grids)
- Motion system (transitions, animations)

Key components :
- App bars (top, bottom, navigation)
- Buttons (filled, outlined, text, icon)
- Cards (elevated, filled, outlined)
- Text fields (filled, outlined)
- Navigation (rail, drawer, tabs)
```

#### Implementation approach
```figma
Tokens first :
- Color tokens define the palette
- Typography tokens establish hierarchy
- Spacing tokens create rhythm

Components built on tokens :
- Consistent appearance
- Flexible customization
- Theme adaptation
- Accessibility built-in
```

### 💙 **Polaris (Shopify)**

#### Design philosophy
```figma
"Build trust and confidence through clarity and consistency."

Component categories :
- Layout : Page, Layout, Stack
- Navigation : Tabs, Pagination, Breadcrumbs
- Actions : Button, ButtonGroup, ActionList
- Forms : TextField, Select, Checkbox
- Feedback : Banner, Badge, Spinner

Implementation :
- React-based component library
- Figma design toolkit
- Documentation website
- Community resources
```

### 🔴 **Ant Design**

#### System architecture
```figma
Design values :
- Natural : Follow nature's patterns
- Certain : Clear and decisive
- Meaningful : Purpose-driven design
- Growing : Evolving ecosystem

Component structure :
- 90+ components
- 5 design patterns
- 7 global tokens
- Mobile-first approach

Usage :
- Enterprise applications
- Complex workflows
- Data visualization
- International products
```

## Conclusion

Les styles et composants sont les **briques de base** d'un design system mature. Ils transforment le design de **craft artisanal** en **ingénierie logicielle**.

> **Rappel :** Un bon système de composants est **simple à comprendre**, **flexible à utiliser**, et **robuste dans le temps**.

## Exercice : Créez votre système de composants

**Temps estimé : 150 minutes**

1. **Analysez** les besoins d'un projet réel
2. **Créez** une palette de styles cohérente
3. **Construisez** 8 composants essentiels avec variants
4. **Testez** l'accessibilité et l'utilisabilité
5. **Documentez** votre système avec guidelines

**Bonus :**
- ✅ Bibliothèque de composants complète
- ✅ Styles globaux et contextuels
- ✅ Tests automatisés d'accessibilité
- ✅ Documentation interactive
- ✅ Plan de maintenance

---

*Dans le prochain chapitre, nous explorerons la création de textes et typographies avancées.*
