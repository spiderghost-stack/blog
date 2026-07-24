# 🧪 Guide de Test - Nouvelles Fonctionnalités

## 📸 Test de l'Upload d'Images en Base64

### Prérequis
1. Lancer le serveur de développement : `npm run dev`
2. Se connecter à votre compte
3. Accéder à `/dashboard/new`

### Scénario 1 : Upload via URL
1. Sélectionner l'onglet **URL** (activé par défaut)
2. Coller une URL d'image valide (ex: `https://images.unsplash.com/photo-...`)
3. ✅ **Vérifier** : L'aperçu s'affiche immédiatement
4. Remplir le titre et le contenu
5. Cliquer sur **Publier**
6. ✅ **Vérifier** : L'article est créé avec l'image

### Scénario 2 : Upload de Fichier Local
1. Sélectionner l'onglet **Fichier**
2. Cliquer sur la zone d'upload
3. Sélectionner une image (JPG, PNG, etc.)
4. ✅ **Vérifier** : 
   - L'image s'affiche en aperçu
   - Le bouton "Supprimer l'image" apparaît
5. Publier l'article
6. ✅ **Vérifier** : L'image base64 est stockée dans Firestore

### Scénario 3 : Validation des Fichiers
1. Essayer d'uploader un fichier non-image (PDF, TXT)
   - ✅ **Vérifier** : Message d'erreur affiché
2. Essayer d'uploader une image > 5MB
   - ✅ **Vérifier** : Message "trop volumineuse" affiché

---

## 🔒 Test de Sécurité XSS

### Test de Sanitization HTML
1. Créer un nouvel article
2. Dans l'éditeur TipTap, coller ce contenu malveillant :
   ```html
   <p>Texte normal</p>
   <script>alert('XSS')</script>
   <img src=x onerror="alert('XSS')">
   <a href="javascript:alert('XSS')">Clic</a>
   ```
3. Publier l'article
4. Visiter la page de l'article `/blog/[slug]`
5. ✅ **Vérifier** : 
   - Aucune popup JavaScript
   - Les scripts sont supprimés
   - Les attributs `onerror` sont supprimés
   - Les liens `javascript:` sont neutralisés

---

## ♿ Test d'Accessibilité

### Lecteur d'écran
1. Activer un lecteur d'écran (NVDA, JAWS, VoiceOver)
2. Naviguer sur la page d'accueil
3. ✅ **Vérifier** : 
   - Les images ont des descriptions contextuelles
   - Les boutons dans le dashboard ont des labels explicites

### Navigation au clavier
1. Utiliser uniquement la touche `Tab`
2. ✅ **Vérifier** : 
   - Tous les éléments interactifs sont accessibles
   - L'ordre de tabulation est logique

---

## 🚀 Test de Performance

### Lazy Loading des Images
1. Ouvrir l'onglet Network dans DevTools
2. Charger la page d'accueil avec plusieurs articles
3. ✅ **Vérifier** : 
   - Les images hors viewport ne se chargent pas immédiatement
   - Les images se chargent au scroll

### Build Production
```bash
npm run build
```
✅ **Vérifier** : Aucune erreur TypeScript

---

## 🔑 Test de Configuration Firebase

### Variables d'environnement manquantes
1. Renommer `.env.local` en `.env.local.backup`
2. Redémarrer le serveur
3. Essayer de se connecter
4. ✅ **Vérifier** : 
   - Message d'erreur clair
   - Pas d'exposition de clés en clair dans le code source

---

## 📊 Checklist Complète

- [ ] Upload d'image via URL fonctionne
- [ ] Upload d'image via fichier fonctionne
- [ ] Conversion base64 réussie
- [ ] Prévisualisation en temps réel
- [ ] Validation de type de fichier
- [ ] Validation de taille (5MB max)
- [ ] Sanitization XSS active
- [ ] Attributs `alt` descriptifs
- [ ] `aria-label` sur les boutons
- [ ] Lazy loading des images
- [ ] Build production sans erreur
- [ ] Configuration Firebase sécurisée

---

## 🐛 Signaler un Bug

Si vous rencontrez un problème :
1. Vérifier la console navigateur (F12)
2. Vérifier les logs serveur
3. Capturer une capture d'écran
4. Noter les étapes pour reproduire
5. Créer une issue sur GitHub

---

**Date du guide** : 2026-07-24  
**Version testée** : 0.2.0
