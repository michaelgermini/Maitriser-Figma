# Optimisation des ressources et performance

## Performance web dans le design

L'**optimisation des performances** doit être considérée dès la phase de design. Un design performant se traduit par une meilleure expérience utilisateur et de meilleurs résultats business.

## Optimisation des images

### 🖼️ **Formats d'images modernes**

#### WebP et AVIF
```figma
Formats nouvelle génération :
- WebP : 25-35% plus petit que JPEG
- AVIF : 50% plus petit que WebP
- Support : Chrome, Firefox, Safari 14+

Fallback strategy :
- WebP avec JPEG fallback
- AVIF avec WebP fallback
- PNG comme fallback universel
```

#### Responsive images
```figma
srcset implementation :
- 480px, 768px, 1024px, 1440px
- 1x, 2x, 3x densities
- Art direction (différentes compositions)
- Format optimization per size

Picture element :
<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <img src="hero.jpg" alt="Hero image">
</picture>
```

### ⚡ **Optimisation CSS et JavaScript**

#### CSS performance
```figma
Critical CSS :
- Above the fold styles inlined
- Non-critical styles deferred
- Unused CSS removed
- CSS minified and compressed

Best practices :
- Avoid @import in CSS
- Use CSS custom properties
- Minimize specificity
- Optimize selectors
```

#### JavaScript optimization
```figma
Code splitting :
- Route-based splitting
- Component-based splitting
- Vendor separation
- Dynamic imports

Tree shaking :
- Remove unused code
- Import only used functions
- Optimize bundle size
- Reduce load time
```

## Design pour la performance

### 📱 **Mobile-first performant**

#### Touch performance
```figma
Touch targets :
- 44px minimum size
- 8px spacing between targets
- Clear visual feedback
- Appropriate timing

Performance considerations :
- 60fps animations
- Hardware acceleration
- Reduced paint operations
- Optimized gestures
```

#### Network performance
```figma
Offline-first design :
- Service worker implementation
- Cache strategies
- Offline indicators
- Background sync

Lazy loading :
- Images below fold
- Non-critical resources
- Route-based loading
- Intersection Observer API
```

### 🎨 **Animations performantes**

#### Hardware acceleration
```figma
CSS transforms :
- translate, rotate, scale
- opacity changes
- Use transform3d for GPU acceleration

Avoid triggering layout :
- No width/height changes
- No margin/padding changes
- No font-size changes
- Prefer transform
```

#### Animation optimization
```figma
Efficient animations :
- Use CSS animations over JavaScript
- RequestAnimationFrame for JS animations
- will-change property for optimization
- Reduced motion support

Performance metrics :
- 60fps target
- <16ms per frame
- Smooth interactions
- Battery friendly
```

## Mesure et monitoring

### 📊 **Core Web Vitals**

#### Google's performance metrics
```figma
LCP (Largest Contentful Paint) :
- Time to largest visible content
- Target: <2.5s
- Impact: Loading experience

FID (First Input Delay) :
- Time to first interaction
- Target: <100ms
- Impact: Interactivity

CLS (Cumulative Layout Shift) :
- Visual stability during load
- Target: <0.1
- Impact: Visual stability
```

#### Design impact
```figma
Design decisions affecting CWV :
- Image optimization (LCP)
- Font loading strategy (LCP)
- Layout stability (CLS)
- JavaScript execution (FID)
- Server response time (LCP)
```

### 🛠️ **Outils de performance**

#### Figma plugins
```figma
Performance tools :
- Stark (accessibility + performance)
- Design tokens (consistency)
- Export optimization
- Asset compression

Design tools :
- Auto-layout for responsive
- Components for consistency
- Styles for maintainability
- Constraints for adaptability
```

#### Developer tools
```figma
Browser tools :
- Chrome DevTools
- Firefox Developer Tools
- Lighthouse audit
- WebPageTest

Performance monitoring :
- Google Analytics
- Real User Monitoring (RUM)
- Core Web Vitals tracking
- Error tracking
```

## Conclusion

L'**optimisation des performances** est une **responsabilité partagée** entre designers et développeurs. Un design performant améliore l'expérience utilisateur et les résultats business.

## Exercice : Optimisez les performances

**Temps estimé : 90 minutes**

1. **Auditez** un design existant
2. **Identifiez** les goulots d'étranglement
3. **Optimisez** les images et assets
4. **Améliorez** les animations
5. **Mesurez** l'impact sur les performances

---

*Continuons avec la réduction de l'empreinte numérique.*
