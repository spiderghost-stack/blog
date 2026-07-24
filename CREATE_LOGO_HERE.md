# 📍 PLACEZ VOTRE LOGO ICI

## 🎯 Instructions Rapides

1. **Créez ou téléchargez votre logo MindLog en PNG**
2. **Nommez-le exactement** : `logo.png`
3. **Placez-le dans** : `public/logo.png`

```
mindlog/
└── public/
    └── logo.png  ← ICI
```

---

## 📐 Spécifications Recommandées

| Propriété | Valeur recommandée |
|-----------|-------------------|
| **Format** | PNG avec transparence (fond transparent) |
| **Largeur** | 40-80px |
| **Hauteur** | 40-80px |
| **Ratio** | 1:1 (carré) |
| **Taille fichier** | < 20KB |
| **Style** | Bordure légère arrondie automatique |

---

## 💡 Suggestions de Design

### Option 1 : Icône simple (Recommandé)
```
┌──────┐
│  📝  │  ← Icône seule (emoji ou SVG)
└──────┘
Format carré 40x40px
```

### Option 2 : Logo avec initiales
```
┌──────┐
│  ML  │  ← Initiales stylisées
└──────┘
Format carré 40x40px
```

### Option 3 : Symbole minimaliste
```
┌──────┐
│  ●   │
│ ───  │  ← Design abstrait
└──────┘
Format carré 40x40px
```

---

## 🎨 Palette de Couleurs Suggérée

Basée sur le thème actuel du site :

- **Principal** : `#6366f1` (Indigo 500)
- **Secondaire** : `#8b5cf6` (Purple 500)
- **Texte** : `#18181b` (Zinc 950) ou blanc
- **Fond** : Transparent

---

## 🛠️ Outils pour Créer un Logo

### En ligne (gratuit)
- **Canva** : https://www.canva.com
- **Looka** : https://looka.com
- **Hatchful** : https://hatchful.shopify.com

### Logiciels
- **Figma** (gratuit)
- **Adobe Illustrator**
- **Inkscape** (gratuit, open source)

---

## 🔍 Où Télécharger un Logo ?

### Icônes gratuites
- **Flaticon** : https://www.flaticon.com
- **Icons8** : https://icons8.com
- **Font Awesome** : https://fontawesome.com

### Logos IA
- **Brandmark** : https://brandmark.io
- **Tailor Brands** : https://www.tailorbrands.com

---

## ✅ Checklist

- [ ] Logo créé/téléchargé
- [ ] Format PNG avec transparence
- [ ] Nommé `logo.png`
- [ ] Placé dans `public/logo.png`
- [ ] Format carré (40x40px minimum, 80x80px recommandé)
- [ ] Fond transparent (pas de fond blanc/noir)
- [ ] Taille < 100KB
- [ ] Testé en mode clair ET sombre
- [ ] Serveur redémarré (`npm run dev`)

---

## 🚀 Après avoir ajouté le logo

```bash
# 1. Redémarrez le serveur
npm run dev

# 2. Ouvrez dans le navigateur
http://localhost:3000

# 3. Vérifiez le header (en haut de la page)
```

Le logo apparaîtra automatiquement dans le header de toutes les pages !

---

## 🌓 Mode Dark (Optionnel)

Si votre logo ne s'affiche pas bien en mode sombre, créez deux versions :

1. `logo-light.png` - Pour fond clair
2. `logo-dark.png` - Pour fond sombre

Ensuite, modifiez `components/layout/site-header.tsx` pour utiliser la logique conditionnelle.

---

## ❓ FAQ

**Q : Le logo ne s'affiche pas ?**
- Vérifiez le nom exact : `logo.png` (minuscules)
- Vérifiez l'emplacement : `public/logo.png`
- Redémarrez le serveur
- Videz le cache : Ctrl+Shift+R

**Q : Le logo est trop grand/petit ?**
- Modifiez `width` et `height` dans `logo-fallback.tsx` ligne 49-50
- Ou changez `className="h-10 w-10"` en `h-8 w-8`, `h-12 w-12`, etc.

**Q : Logo pixelisé ?**
- Utilisez une image plus grande (80x80px minimum)
- Vérifiez la qualité de l'export PNG
- Utilisez un format vectoriel SVG si possible

**Q : Le fond n'est pas transparent ?**
- Dans votre éditeur, exportez en PNG avec canal alpha
- Photoshop : Décochez "Background" avant l'export
- Canva : Téléchargez en PNG transparent

---

**Fichier de configuration** : `components/layout/logo-fallback.tsx:46-55`

**Documentation complète** : `public/LOGO_INSTRUCTIONS.txt`
