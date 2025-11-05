# ⚡ BX Logo - Quick Reference Card

## 🎯 ONE-MINUTE SETUP

```bash
# 1. Add your logo PNG
public/bx-logo.png

# 2. Update image source
components/AnimatedLogo.tsx (line 262)
src="/bx-logo.svg" → src="/bx-logo.png"

# 3. Done! 🎉
```

---

## 📍 Logo Locations

| Location | Size | File | Features |
|----------|------|------|----------|
| Hero | 300px | `LandingSequence.tsx` | All effects |
| Top-left | 60px | `CommandBar.tsx` | Always visible |
| Menu | 80px | `CommandBar.tsx` | In menu overlay |
| Footer | 100px | `Footer.tsx` | Parallax |

---

## 🎮 Keyboard Shortcuts

| Keys | Action |
|------|--------|
| **B** → **X** | Trigger easter egg explosion |
| **ESC** | Close easter egg |

---

## 🎨 Animation Effects

✨ 3D Parallax (mouse tracking)
✨ 30 Orbiting Particles  
✨ Rotating Rings (2 counter-rotating)
✨ Tactical Glow (pulsing)
✨ Scanline Sweep
✨ Corner Brackets (hero only)
✨ Entrance Animation
✨ Hover Effects
✨ Energy Fields

---

## 🎛️ Props Reference

```tsx
<AnimatedLogo 
  size={300}                    // pixels
  variant="hero"                // hero | default | compact
  enableParallax={true}         // 3D mouse tracking
  enableParticles={true}        // orbiting particles
  className="custom-class"      // optional CSS
/>
```

---

## 🎭 Variants Quick Pick

```tsx
// Landing page - ALL THE EFFECTS
<AnimatedLogo size={300} variant="hero" 
  enableParallax={true} enableParticles={true} />

// Normal sections - Balanced
<AnimatedLogo size={200} variant="default" 
  enableParallax={true} enableParticles={true} />

// Navigation/Menu - Minimal
<AnimatedLogo size={80} variant="compact" 
  enableParallax={false} enableParticles={false} />
```

---

## 🔧 Quick Tweaks

### More Particles
`AnimatedLogo.tsx:75`
```tsx
Array.from({ length: 50 }, ...)  // was 30
```

### More/Less Rotation
`AnimatedLogo.tsx:53-54`
```tsx
[30, -30]  // was [15, -15]
```

### Change Glow Color
`globals.css` search: `rgba(107, 124, 90,`

---

## 🐛 Quick Fixes

**Logo not showing?**
→ Check `public/bx-logo.png` exists
→ Clear cache (Ctrl+Shift+R)
→ Restart server

**Blurry logo?**
→ Use 1000x1000px minimum
→ Export at higher resolution

**White background?**
→ Use PNG (not JPG)
→ Export with transparency

---

## 📁 Files to Know

**Main Component**: `components/AnimatedLogo.tsx`
**Easter Egg**: `components/LogoEasterEgg.tsx`
**Animations**: `app/globals.css`

---

## 🎬 Animation Timeline (Hero)

```
0.0s  → Particles start
0.5s  → Logo entrance begins
2.0s  → Logo fully revealed
2.0s  → Text animations
3.5s  → Corner brackets
4.0s  → Scroll indicator
```

---

## 🎨 Color Codes

```css
Tactical Olive: #6B7C5A
Tactical Amber: #C59D5F  
Tactical Black: #0A0A0A
Tactical Glow:  #6B7C5A
```

---

## ⚡ Performance

- **60 FPS** target
- **GPU** accelerated
- **~3KB** bundle size
- **Optimized** images

---

## 📚 Full Docs

- `FINAL_LOGO_README.md` - Overview
- `ADD_YOUR_LOGO.md` - Setup guide
- `LOGO_INTEGRATION.md` - Technical docs
- `LOGO_FEATURES_SUMMARY.md` - All features

---

## ✅ Checklist

- [ ] Added `public/bx-logo.png`
- [ ] Updated image source in `AnimatedLogo.tsx`
- [ ] Tested on desktop
- [ ] Tested on mobile
- [ ] Tried B+X easter egg
- [ ] Customized colors (optional)
- [ ] Adjusted effects (optional)
- [ ] Deployed! 🚀

---

**Status**: 🔥 READY TO ROCK
**Your Logo**: 💯 LEGENDARY

*Print this card or keep it handy!*

