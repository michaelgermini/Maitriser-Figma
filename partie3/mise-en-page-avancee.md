# Techniques avancées de mise en page

## Introduction à la mise en page avancée

La **mise en page avancée** combine les principes du design, les contraintes techniques, et les attentes des utilisateurs pour créer des expériences visuelles sophistiquées et fonctionnelles.

## Layouts complexes

### 🏗️ **Architecture de l'information**

#### Information hierarchy
```figma
Primary content :
- Main message or action
- Above the fold
- Largest visual weight
- Immediate user attention

Secondary content :
- Supporting information
- Navigation and tools
- Medium visual weight
- Secondary actions

Tertiary content :
- Contextual information
- Footer, legal, metadata
- Lightest visual weight
- Background actions
```

#### Content relationships
```figma
Visual connections :
- Proximity grouping
- Similar styling
- Connecting elements
- Progressive disclosure

Content flow :
- Reading patterns (F, Z, Gutenberg)
- Visual hierarchy
- Action sequences
- User journey mapping
```

### 📐 **Grilles avancées**

#### CSS Grid layouts
```figma
Named grid areas :
- Header, main, sidebar, footer
- Article, comments, related
- Hero, features, testimonials

Grid templates :
- grid-template-columns: 1fr 2fr 1fr
- grid-template-rows: auto 1fr auto
- grid-gap: 24px
- Responsive breakpoints
```

#### Asymmetrical grids
```figma
Creative layouts :
- Golden ratio divisions
- Fibonacci sequences
- Modular scales
- Dynamic proportions

Implementation :
- Custom grid systems
- Flexible components
- Content-driven sizing
- Visual balance
```

## Layouts spécialisés

### 📱 **Mobile-first responsive**

#### Progressive enhancement
```figma
Base layer (320px) :
- Essential content only
- Single column layout
- Large touch targets
- Simplified navigation

Enhancement layers :
- 480px : Improved spacing
- 768px : Two-column layout
- 1024px : Full desktop layout
- 1440px : Enhanced spacing
```

#### Touch-friendly design
```figma
Touch targets :
- Minimum 44px × 44px
- 8px spacing between targets
- Thumb-friendly zones
- Swipe gesture support

Mobile patterns :
- Bottom navigation
- Pull-to-refresh
- Slide-up modals
- Card-based layouts
```

### 🖥️ **Desktop application layouts**

#### Dashboard layouts
```figma
Grid systems :
- 12-column dashboard grid
- Widget-based layouts
- Sidebar + main content
- Top navigation + toolbar

Information density :
- High-density data tables
- Complex filtering options
- Multi-panel interfaces
- Keyboard shortcuts
```

#### Enterprise applications
```figma
Complex workflows :
- Multi-step processes
- Data visualization
- Advanced filtering
- Bulk operations

Layout patterns :
- Master-detail views
- Split-screen interfaces
- Tabbed navigation
- Collapsible panels
```

## Techniques de composition

### 🎨 **Balance et harmonie**

#### Visual balance
```figma
Symmetrical balance :
- Mirror image layout
- Formal, stable, traditional
- Center-aligned content
- Equal visual weight

Asymmetrical balance :
- Unequal elements balanced
- Dynamic, modern, engaging
- Rule of thirds application
- Visual interest
```

#### Golden ratio
```figma
Mathematical proportion :
- Ratio : 1:1.618
- Natural harmony
- Pleasing proportions
- Used in art and design

Applications :
- Image aspect ratios
- Text column widths
- Component proportions
- Spacing systems
```

### 📐 **Espace et respiration**

#### White space strategy
```figma
Active white space :
- Intentional spacing
- Visual hierarchy
- Content separation
- Breathing room

Passive white space :
- Unintentional gaps
- Visual clutter
- Poor composition
- Confusing layout

Implementation :
- 8px base unit system
- Consistent spacing scale
- Generous margins
- Content breathing room
```

#### Visual rhythm
```figma
Repetition patterns :
- Consistent spacing
- Aligned elements
- Similar components
- Visual flow

Grid alignment :
- Baseline alignment
- Consistent margins
- Element positioning
- Visual consistency
```

## Layouts adaptatifs

### 🔄 **Container queries**

#### Modern responsive design
```figma
Container-based :
- Component-level responsive
- Independent of viewport
- Flexible layouts
- Better performance

Implementation :
- Container size contexts
- Component breakpoints
- Adaptive content
- Layout shifts
```

#### Component-level responsive
```figma
Card components :
- Compact : Icon + title
- Comfortable : Icon + title + description
- Spacious : Full content + actions

Navigation components :
- Mobile : Hamburger menu
- Tablet : Partial menu
- Desktop : Full menu
```

### 🌐 **International layouts**

#### Right-to-left (RTL) support
```figma
Layout mirroring :
- Text alignment : Right-aligned
- Icon positioning : Flipped
- Navigation order : Reversed
- Animation directions : Adjusted

Implementation :
- Direction property in Figma
- Logical properties in CSS
- Cultural considerations
- Testing requirements
```

#### Multi-language considerations
```figma
Text expansion :
- German : 20-30% longer
- Finnish : 15-25% longer
- Arabic : RTL layout
- Chinese : Character density

Layout adaptation :
- Flexible container widths
- Dynamic spacing
- Content overflow handling
- Typography scaling
```

## Mise en page créative

### 🎭 **Broken grid layouts**

#### Creative freedom
```figma
Intentional asymmetry :
- Visual interest creation
- Hierarchy establishment
- Brand personality
- User engagement

Techniques :
- Overlapping elements
- Angled components
- Irregular spacing
- Dynamic positioning
```

#### Magazine-style layouts
```figma
Editorial design :
- Large hero images
- Pull quotes
- Sidebar content
- Multi-column text
- Visual storytelling

Implementation :
- Grid overlays
- Image-text balance
- Typography hierarchy
- Color accents
```

### 🖼️ **Image-text relationships**

#### Visual hierarchy
```figma
Image dominance :
- Hero images (60%+ space)
- Full-width backgrounds
- Image overlays
- Visual impact

Text dominance :
- Article layouts
- Documentation
- Forms and inputs
- Content focus

Balanced layouts :
- 50/50 splits
- Golden ratio
- Visual harmony
- Equal importance
```

#### Integration techniques
```figma
Text over image :
- Overlay gradients
- Text shadows
- High contrast
- Accessibility considerations

Image in text :
- Drop caps
- Pull quotes
- Initial letters
- Visual breaks
```

## Performance et optimisation

### ⚡ **Layout performance**

#### Critical rendering path
```figma
Above the fold :
- Hero content first
- Progressive loading
- Skeleton screens
- Perceived performance

Layout stability :
- No layout shifts
- Reserved space
- Consistent sizing
- Smooth transitions
```

#### Responsive images
```figma
Adaptive images :
- Multiple resolutions
- Format optimization
- Lazy loading
- Progressive enhancement

Implementation :
- srcset attributes
- Picture elements
- WebP format
- Compression levels
```

## Layouts d'interface utilisateur

### 🔧 **Application layouts**

#### Navigation patterns
```figma
App shell layout :
- Persistent navigation
- Consistent header
- Main content area
- Responsive sidebar

Tab-based navigation :
- Top tab bar
- Content sections
- State management
- Deep linking

Drawer navigation :
- Slide-out menu
- Overlay content
- Gesture support
- Accessibility
```

#### Content organization
```figma
List-detail pattern :
- Master list (left)
- Detail view (right)
- Selection states
- Responsive adaptation

Card-based layouts :
- Grid or masonry
- Variable heights
- Load more patterns
- Infinite scroll
```

### 📊 **Dashboard layouts**

#### Information architecture
```figma
Grid systems :
- 12-column dashboard grid
- Responsive breakpoints
- Widget sizing
- Drag and drop

Data visualization :
- Chart placement
- Metric hierarchy
- Filter panels
- Export options
```

#### Real-time layouts
```figma
Live updates :
- Streaming data
- Status indicators
- Notification systems
- Auto-refresh

Performance :
- Efficient rendering
- Memory management
- Network optimization
- User feedback
```

## Techniques avancées

### 🎯 **CSS techniques avancées**

#### Flexbox mastery
```figma
Container properties :
- display: flex
- flex-direction: row/column
- justify-content: space-between/around/evenly
- align-items: stretch/center/baseline

Item properties :
- flex-grow: 1
- flex-shrink: 0
- flex-basis: auto
- align-self: auto/center
```

#### Grid mastery
```figma
Grid container :
- display: grid
- grid-template-columns: repeat(3, 1fr)
- grid-template-rows: auto 1fr auto
- grid-gap: 16px

Grid items :
- grid-column: span 2
- grid-row: span 3
- justify-self: center
- align-self: end
```

### 🔄 **Layout animations**

#### Smooth transitions
```figma
Page transitions :
- Slide animations
- Fade effects
- Scale transforms
- Smart animate in Figma

Implementation :
- CSS transitions
- Transform properties
- Timing functions
- Performance optimization
```

#### Micro-interactions
```figma
Hover effects :
- Button elevation
- Icon rotation
- Color transitions
- Size changes

Loading states :
- Skeleton screens
- Progress indicators
- Shimmer effects
- Placeholder content
```

## Tests et validation

### 🧪 **Layout testing**

#### Cross-device testing
```figma
Device coverage :
- Mobile phones (320px - 414px)
- Tablets (768px - 1024px)
- Desktops (1024px - 1920px)
- Large screens (1920px+)

Testing tools :
- Browser dev tools
- Responsive design mode
- Physical device testing
- User testing sessions
```

#### Accessibility testing
```figma
Screen reader testing :
- Semantic structure
- Heading hierarchy
- Landmark navigation
- Alternative text

Keyboard testing :
- Tab order
- Focus indicators
- Skip links
- Modal navigation
```

## Études de cas

### 🏪 **E-commerce layout**

#### Product page layout
```figma
Information hierarchy :
- Product image (50% width)
- Product details (30% width)
- Purchase actions (20% width)

Responsive adaptation :
- Mobile : Stacked layout
- Tablet : Two-column layout
- Desktop : Three-column layout

Performance considerations :
- Image optimization
- Progressive loading
- Quick actions
```

### 📱 **Social media layout**

#### Feed design
```figma
Content types :
- Text posts
- Image posts
- Video posts
- Mixed content

Layout algorithm :
- Masonry grid
- Infinite scroll
- Load more buttons
- Pull-to-refresh

Engagement elements :
- Like, comment, share
- User avatars
- Timestamps
- Action buttons
```

### 📰 **News website layout**

#### Editorial hierarchy
```figma
Above the fold :
- Breaking news banner
- Navigation header
- Featured article
- Secondary stories

Below the fold :
- Category sections
- Related articles
- Newsletter signup
- Footer content

Typography system :
- Headline hierarchy
- Body text optimization
- Pull quote styling
- Caption treatment
```

## Conclusion

La mise en page avancée est un **art technique** qui combine créativité et contraintes. Un bon layout n'est pas seulement beau, il est **fonctionnel**, **accessible**, et **performant**.

> **Rappel :** Le meilleur layout est celui que l'utilisateur ne **remarque pas**, car il est **naturel** et **efficace**.

## Exercice : Créez un layout complexe

**Temps estimé : 150 minutes**

1. **Analysez** les besoins d'un layout complexe
2. **Concevez** une architecture d'information
3. **Implémentez** un système de grilles avancé
4. **Testez** la responsivité sur tous les devices
5. **Optimisez** pour la performance et l'accessibilité

**Bonus :**
- ✅ Layout adaptatif avec container queries
- ✅ Animations et transitions fluides
- ✅ Tests d'accessibilité complets
- ✅ Performance optimisée
- ✅ Documentation technique

---

*Vous avez maintenant les bases solides de la création et manipulation dans Figma ! Dans la Partie 4, nous explorerons les design systems.*
