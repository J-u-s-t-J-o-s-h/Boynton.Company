# BX Logo Integration Guide

## Overview
Your stunning BX logo has been integrated throughout the Boynton Company website with crazy animations and effects!

## Logo Locations

### 1. **Hero Section (Landing Page)**
- Location: `components/LandingSequence.tsx`
- Size: 300px
- Features:
  - Epic cinematic reveal animation
  - 3D parallax movement following mouse
  - Orbiting particle effects (30 particles)
  - Rotating ring effects
  - Pulsing tactical glow
  - Corner accent brackets
  - Scanline effect overlay
  - "SYSTEM ACTIVE" status indicator

### 2. **Fixed Top-Left Logo**
- Location: `components/CommandBar.tsx` (top-left corner)
- Size: 60px
- Features:
  - Compact variant
  - Subtle glow effect
  - Always visible while scrolling

### 3. **Command Menu**
- Location: `components/CommandBar.tsx` (in expanded menu)
- Size: 80px
- Features:
  - Particles enabled
  - Animated glow
  - Central placement in menu

### 4. **Footer**
- Location: `components/Footer.tsx`
- Size: 100px
- Features:
  - Parallax enabled
  - Smooth fade-in animation
  - Interactive hover effects

## Logo Component

### File: `components/AnimatedLogo.tsx`

#### Props
```typescript
interface AnimatedLogoProps {
  className?: string          // Additional CSS classes
  size?: number              // Logo size in pixels (default: 400)
  enableParallax?: boolean   // 3D mouse tracking (default: true)
  enableParticles?: boolean  // Orbiting particles (default: true)
  variant?: 'default' | 'hero' | 'compact'  // Display style
}
```

#### Variants
1. **default** - Standard animated logo
2. **hero** - Full cinematic entrance with all effects
3. **compact** - Minimal animations for smaller displays

## Animations & Effects

### CSS Animations (in `app/globals.css`)
- `tactical-pulse` - Pulsing glow effect (3s)
- `holographic` - Color shift effect (5s)
- `energy-field` - Rotating field animation (8s)
- `scanline` - Vertical scanning effect
- `float` - Gentle floating motion
- `pulse-glow` - Blur pulse effect

### Framer Motion Animations
1. **3D Rotation**
   - Follows mouse position
   - Spring physics (stiffness: 100, damping: 20)
   - Rotation range: ±15 degrees

2. **Particles**
   - 30 orbiting particles
   - Individual timing and paths
   - Opacity and scale pulsing

3. **Glow Effects**
   - Multiple layered box-shadows
   - Tactical olive and amber colors
   - Infinite pulse animation

4. **Rotating Rings**
   - Two counter-rotating rings
   - Blur effect for depth
   - Scale on hover

## Logo Files

### SVG Version
- **File**: `public/bx-logo.svg`
- **Format**: Scalable Vector Graphics
- **Features**: 
  - Metallic gradient effects
  - Tactical olive and amber colors
  - Inner shadows for depth
  - Corner brackets
  - Outer rings

### PNG Version (Your Actual Logo)
- **File**: `public/bx-logo.png` ⚠️ **ACTION REQUIRED**
- **Recommended specs**:
  - Size: 1000x1000px minimum
  - Format: PNG with transparency
  - Resolution: 72-144 DPI

## Adding Your Custom Logo

To replace the SVG with your actual PNG logo:

1. Save your logo as `public/bx-logo.png`
2. Ensure it has a transparent background
3. Update the image path in `components/AnimatedLogo.tsx`:

```tsx
<Image
  src="/bx-logo.png"  // Change from .svg to .png
  alt="BX Logo"
  fill
  className="object-contain"
  priority
/>
```

## Color Scheme

The logo animations use your tactical color palette:
- **Primary**: `#6B7C5A` (tactical-olive)
- **Secondary**: `#C59D5F` (tactical-amber)
- **Glow**: Tactical olive with varying opacity
- **Accent**: Amber highlights

## Performance Considerations

- Logo uses Next.js Image optimization
- Priority loading on hero section
- GPU-accelerated transforms (translateZ, rotateX, rotateY)
- Framer Motion optimized animations
- Particles rendered with absolute positioning

## Customization Tips

### Adjust Particle Count
```tsx
// In AnimatedLogo.tsx, line ~75
const particles = enableParticles ? Array.from({ length: 30 }, ...) 
// Change 30 to your desired count
```

### Modify Glow Intensity
```css
/* In app/globals.css */
.filter-glow-tactical-intense {
  filter: drop-shadow(0 0 20px rgba(107, 124, 90, 0.8))  /* Increase/decrease */
}
```

### Change Rotation Sensitivity
```tsx
// In AnimatedLogo.tsx, line ~53-54
const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]))
// Change [15, -15] to adjust rotation range
```

## Browser Support

- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers
- ⚠️ Reduced motion respects user preferences

## Future Enhancements

Potential additions:
- [ ] WebGL version with enhanced 3D effects
- [ ] Sound effects on interaction
- [ ] Dynamic lighting based on time of day
- [ ] Easter egg animations
- [ ] Logo morphing transitions
- [ ] VR/AR support

## Support

For issues or questions about the logo integration:
1. Check browser console for errors
2. Verify image file exists in `public/` directory
3. Ensure Next.js Image component is configured
4. Test with different screen sizes

---

**Status**: 🎨 EPIC LOGO INTEGRATION COMPLETE
**Level**: 🔥 CRAZY MODE ACTIVATED

