# Composants réutilisables

## Introduction aux composants

Les **composants réutilisables** sont les **briques de base** d'un design system. Ils encapsulent le design et le comportement pour créer des expériences cohérentes et maintenables.

## Architecture des composants

### 🧩 **Hiérarchie des composants**

#### Atomic Design (Brad Frost)
```figma
Atoms (Éléments de base) :
- Buttons, inputs, icons
- Indivisible elements
- Single responsibility
- Consistent styling

Molecules (Groupes simples) :
- Search bar, navigation items
- 2-3 atoms combined
- Specific functionality
- Reusable patterns

Organisms (Sections complexes) :
- Header, footer, cards
- Multiple molecules
- Complete sections
- Layout structures

Templates (Structures de page) :
- Page layouts, grids
- Component arrangements
- Content hierarchy
- Responsive skeletons

Pages (Expériences complètes) :
- Real user scenarios
- Content integration
- Interaction flows
- End-to-end testing
```

#### Figma component structure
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

## Création de composants

### 🎯 **Workflow de création**

#### 1. Planification
```figma
Define component scope :
- What problem does it solve?
- What states does it need?
- What properties should be customizable?
- How will it be used?

Research and analysis :
- User needs and behaviors
- Technical constraints
- Accessibility requirements
- Performance considerations
```

#### 2. Design et prototypage
```figma
Visual design :
- Pixel-perfect execution
- Multiple screen sizes
- Different content lengths
- Edge cases consideration

Interactive prototype :
- All states and variants
- User flows
- Error handling
- Loading states
```

#### 3. Développement et test
```figma
Developer handoff :
- Clear specifications
- Code examples
- Asset exports
- Documentation

Testing and validation :
- Accessibility compliance
- Cross-browser testing
- Performance optimization
- User feedback
```

### 🛠️ **Outils de développement**

#### Figma Dev Mode
```figma
Code generation :
- CSS properties
- React components
- iOS Swift code
- Android XML

Asset optimization :
- SVG optimization
- PNG compression
- Multiple scales (1x, 2x, 3x)
- Batch export

Developer resources :
- Component documentation
- Usage examples
- Property definitions
- Responsive behavior
```

#### Design tokens integration
```figma
Token system :
- Colors : Primary, secondary, semantic
- Typography : Font families, sizes, weights
- Spacing : Base unit, scale
- Shadows : Elevation levels
- Border radius : Component shapes

Implementation :
- Token mapping in code
- Theme customization
- Dark mode support
- Brand variations
```

## Types de composants

### 🔘 **Boutons (Buttons)**

#### Hiérarchie des boutons
```figma
Primary button :
- Background : Primary color
- Text : White
- Size : 44px height minimum
- Usage : Main actions

Secondary button :
- Background : Transparent
- Border : Primary color
- Text : Primary color
- Usage : Secondary actions

Tertiary button :
- Background : Gray 100
- Text : Gray 900
- Usage : Least important actions
```

#### États et variants
```figma
Button states :
- Default : Rest state
- Hover : Visual feedback
- Focus : Accessibility (keyboard)
- Active : Pressed state
- Disabled : Non-interactive
- Loading : Spinner state

Button variants :
- Size : Small, Medium, Large
- Shape : Square, Rounded, Pill
- Icon : Left, Right, Only icon
- Full width : Block level
```

### 📋 **Formulaires (Forms)**

#### Input components
```figma
Text input :
- Label : Above or inline
- Placeholder : Example format
- Help text : Instructions
- Error message : Validation feedback
- Icon : Search, email, etc.

Select dropdown :
- Trigger : Clickable area
- Options : Scrollable list
- Search : Filter options
- Multi-select : Checkbox style

Checkbox/Radio :
- Label : Descriptive text
- States : Checked, unchecked, indeterminate
- Group : Related options
- Validation : Error styling
```

#### Validation et feedback
```figma
Real-time validation :
- Format checking
- Availability checking
- Strength indicators
- Progress feedback

Error handling :
- Inline error messages
- Field highlighting
- Icon indicators
- Summary of errors
```

### 🧭 **Navigation (Navigation)**

#### Navigation patterns
```figma
Top navigation :
- Logo (left)
- Menu items (center)
- User menu/CTA (right)
- Sticky behavior
- Mobile hamburger

Side navigation :
- Vertical menu structure
- Collapsible sections
- Active indicators
- Mobile slide-out

Bottom navigation :
- Mobile-first approach
- 3-5 items maximum
- Icon + label
- Touch-friendly
```

#### États de navigation
```figma
Active state :
- Current page indication
- Visual emphasis
- Context awareness

Hover state :
- Preview functionality
- Visual feedback
- Accessibility support

Focus state :
- Keyboard navigation
- Clear indication
- Skip links
- Screen reader support
```

## Composants avancés

### 🎨 **Data display components**

#### Cards and containers
```figma
Product card :
- Image : Aspect ratio maintained
- Title : Auto-resize text
- Price : Prominent styling
- CTA : Button component
- Hover : Elevation increase

Article card :
- Image : Thumbnail or hero
- Title : Headline styling
- Excerpt : Text preview
- Author : Avatar + name
- Date : Metadata styling

Stats card :
- Metric : Large number display
- Trend : Arrow indicators
- Comparison : Percentage change
- Chart : Mini visualization
```

#### Data visualization
```figma
Chart components :
- Bar chart : Data comparison
- Line chart : Trend analysis
- Pie chart : Proportion display
- Area chart : Volume over time

Implementation :
- SVG-based graphics
- Responsive sizing
- Color accessibility
- Interactive tooltips
```

### 🔄 **Interactive components**

#### Modal and overlay
```figma
Modal structure :
- Overlay : Semi-transparent background
- Container : Centered content
- Header : Title and close button
- Body : Main content
- Footer : Action buttons

Behavior :
- Focus management
- Keyboard navigation (Escape)
- Click outside to close
- Scroll lock on body

Variants :
- Alert : Confirmation dialogs
- Form : Data entry
- Content : Image, video, text
- Loading : Progress indication
```

#### Dropdown and menu
```figma
Dropdown trigger :
- Button or input styling
- Arrow indicator
- Click or hover activation

Menu content :
- Option list
- Icons and shortcuts
- Separators
- Disabled states

Positioning :
- Below trigger (default)
- Above trigger (smart)
- Aligned left/center/right
- Viewport awareness
```

## Performance et optimisation

### ⚡ **Component performance**

#### Loading optimization
```figma
Lazy loading :
- Components load when needed
- Reduce initial bundle size
- Improve perceived performance
- Better user experience

Code splitting :
- Route-based splitting
- Component-based splitting
- Dynamic imports
- Tree shaking
```

#### Bundle size optimization
```figma
Component efficiency :
- Minimal DOM elements
- Optimized CSS
- Tree shaking unused code
- Compressed assets

Best practices :
- SVG icons over icon fonts
- CSS-in-JS optimization
- Component memoization
- Virtual scrolling for lists
```

## Tests et validation

### 🧪 **Component testing**

#### Visual regression testing
```figma
Automated testing :
- Screenshot comparison
- Pixel-perfect validation
- Cross-browser testing
- Responsive testing

Tools :
- Chromatic
- Percy
- Applitools
- Custom scripts
```

#### Accessibility testing
```figma
Automated checks :
- Color contrast ratios
- Keyboard navigation
- Screen reader compatibility
- ARIA attributes

Manual testing :
- Screen reader navigation
- Keyboard-only usage
- High contrast mode
- Zoom functionality
```

### 📊 **Usage analytics**

#### Component metrics
```figma
Usage tracking :
- Component adoption rate
- Popular variants
- User interaction patterns
- Performance impact

Improvement insights :
- User feedback
- Bug reports
- Feature requests
- A/B testing results
```

## Conclusion

Les composants réutilisables transforment le design de **craft artisanal** en **ingénierie logicielle**. Ils permettent de créer des produits cohérents, maintenables et évolutifs.

> **Rappel :** Un bon composant est **simple à comprendre**, **flexible à utiliser**, et **robuste dans le temps**.

## Exercice : Créez une bibliothèque de composants

**Temps estimé : 120 minutes**

1. **Identifiez** 10 composants essentiels pour votre projet
2. **Créez** chaque composant avec variants et états
3. **Testez** l'accessibilité et l'utilisabilité
4. **Documentez** l'utilisation et les propriétés
5. **Optimisez** pour la performance

**Bonus :**
- ✅ Tests automatisés mis en place
- ✅ Documentation interactive
- ✅ Analytics d'utilisation
- ✅ Plan d'évolution
- ✅ Formation de l'équipe

---

*Dans le prochain chapitre, nous explorerons les bibliothèques partagées et la collaboration en équipe.*
