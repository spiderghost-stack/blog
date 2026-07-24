# Changelog - MindLog

## [0.2.0] - 2026-07-24

### ✨ Nouvelles fonctionnalités
- **Upload d'images en base64** : Conversion automatique des fichiers uploadés en base64 pour stockage direct dans Firestore
- Interface d'upload à double mode : URL ou Fichier local
- Validation de type et taille d'image (max 5MB)
- Prévisualisation en temps réel de l'image

### 🐛 Corrections de bugs
- Correction de la typo `ceateAt` → `createdAt` dans la création de posts
- Correction du bloc `finally` manquant dans `auth-form.tsx`
- Suppression de l'import inutilisé `cleanImageUrl`

### 🔒 Sécurité
- **CRITIQUE** : Suppression des clés Firebase hardcodées
- Ajout de `.env.example` pour documentation
- Implémentation de `sanitizeHTML()` pour prévenir les attaques XSS
- Filtrage des balises `<script>`, attributs `on*` et `javascript:` URLs

### ⚡ Performance
- Ajout de `loading="lazy"` sur toutes les images
- Optimisation du chargement des ressources

### ♿ Accessibilité
- Amélioration des attributs `alt` sur les images (descriptions contextuelles)
- Ajout de `aria-label` sur les boutons d'action
- Meilleure expérience pour les lecteurs d'écran

### 🎨 Améliorations UX
- Interface d'upload plus intuitive avec icônes
- Bouton de suppression d'image uploadée
- Messages d'erreur plus explicites

### 📝 Documentation
- Rapport d'audit complet (`AUDIT_REPORT.md`)
- Guide de configuration Firebase (`.env.example`)
- Ce changelog

### 🔧 Fichiers modifiés
- `app/dashboard/new/page.tsx` - Upload base64 + corrections
- `components/auth/auth-form.tsx` - Correction finally
- `app/blog/[slug]/page.tsx` - Sanitization + accessibilité
- `components/blog/post-card.tsx` - Accessibilité
- `app/dashboard/page.tsx` - Aria-labels
- `src/lib/utils.ts` - Fonction sanitizeHTML
- `src/lib/firebase/config.ts` - Sécurité

---

## [0.1.0] - 2026-06-29

### 🎉 Version initiale
- Application Next.js 16 avec Tailwind CSS
- Authentification Firebase (Email/Password + Google)
- Éditeur de blog avec TipTap
- Dashboard auteur
- Système de posts avec Firestore
- Mode sombre
- Design responsive
