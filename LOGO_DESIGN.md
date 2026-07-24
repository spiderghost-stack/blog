# 🎨 Logo MindLog - Design Documentation

**Date** : 24 juillet 2026  
**Version** : 1.0.0  
**Fichier** : `components/ui/mindlog-logo.tsx`

---

## 📐 Design du Logo

Le nouveau logo MindLog est un **SVG personnalisé** composé de deux éléments :

### 1. **Icône** (40x40px)
- **Forme** : Carré arrondi avec gradient indigo → violet
- **Symbole** : Deux accolades `< >` avec un point central
- **Signification** :
  - Les accolades représentent le **code/développement**
  - Le point central symbolise la **pensée/idée**
  - Ensemble = "Log your Mind" (Journalisez votre pensée)

### 2. **Typographie**
- **Police** : System sans-serif (native du navigateur)
- **Taille** : 20px
- **Poids** : 700 (Bold)
- **Couleur** : `currentColor` (s'adapte au thème dark/light)

---

## 🎨 Palette de Couleurs

```css
Gradient Icon:
- Start: #6366f1 (Indigo 500)
- End:   #8b5cf6 (Purple 500)

Symboles:
- Blanc (#FFFFFF)

Texte:
- currentColor (zinc-950 en light / white en dark)
```

---

## 📏 Dimensions

```
Viewbox:  180 x 40
Icon:     40 x 40
Text:     130 x 40
```

---

## 💻 Utilisation

### Import
```tsx
import { MindLogLogo } from "@/components/ui/mindlog-logo";
```

### Exemples
```tsx
// Taille par défaut (h-8)
<MindLogLogo />

// Taille personnalisée
<MindLogLogo className="h-10 w-auto" />
<MindLogLogo className="h-6 w-auto" />
```

---

## 🔄 Changements Appliqués

### Avant (Logo texte)
```tsx
<Link href="/">
  <div className="rounded-xl bg-indigo-600 p-2">
    <Sparkles className="h-4 w-4" />
  </div>
  <span>MindLog</span>
</Link>
```

### Après (Logo SVG)
```tsx
<Link href="/">
  <MindLogLogo className="h-8 w-auto" />
</Link>
```

---

## 🎯 Avantages du Nouveau Logo

1. ✅ **Identité visuelle forte** : Logo unique et reconnaissable
2. ✅ **SVG responsive** : S'adapte à toutes les tailles sans perte de qualité
3. ✅ **Thème adaptatif** : S'ajuste automatiquement au mode dark/light
4. ✅ **Performance** : Pas d'image externe à charger (inline SVG)
5. ✅ **Accessibilité** : Utilise `currentColor` pour le contraste

---

## 🖼️ Aperçu Visuel

```
┌─────────────────────────┐
│  ┌────┐                 │
│  │ <● │  MindLog        │
│  │ >  │                 │
│  └────┘                 │
└─────────────────────────┘
    Icon    Texte
```

---

## 📝 Slider - Bordures Réduites

### Changement appliqué
```tsx
// Avant
rounded-[2rem]  // 32px de rayon

// Après
rounded-xl      // 12px de rayon
```

**Fichier** : `components/ui/hero-slider.tsx:57`

---

## ✅ Status

- ✅ Logo créé (`mindlog-logo.tsx`)
- ✅ Header mis à jour (`site-header.tsx`)
- ✅ Slider bordures réduites (`hero-slider.tsx`)
- ✅ Build production réussi
- ✅ Compatible dark mode
- ✅ Responsive

---

**Designer** : Claude Code  
**Date de création** : 2026-07-24
