# 🚀 Guide de Déploiement MindLog sur Render

## ✅ Prérequis

- [x] Projet pushé sur GitHub
- [ ] Compte Render (gratuit) : https://render.com
- [ ] Configuration Firebase prête

---

## 📋 Étapes de Déploiement

### 1️⃣ Créer un compte Render

1. Allez sur https://render.com
2. Cliquez sur **"Get Started for Free"**
3. Connectez-vous avec votre compte **GitHub**

---

### 2️⃣ Créer un nouveau Web Service

1. Une fois connecté, cliquez sur **"New +"** (en haut à droite)
2. Sélectionnez **"Web Service"**
3. Connectez votre dépôt GitHub :
   - Cliquez sur **"Connect account"** si pas déjà fait
   - Recherchez votre repo **mindlog**
   - Cliquez sur **"Connect"**

---

### 3️⃣ Configuration du Service

Remplissez les champs suivants :

| Champ | Valeur |
|-------|--------|
| **Name** | `mindlog` (ou un nom unique) |
| **Region** | `Frankfurt (EU Central)` |
| **Branch** | `main` (ou `master`) |
| **Root Directory** | *(laisser vide)* |
| **Runtime** | `Node` |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |
| **Plan** | `Free` |

---

### 4️⃣ Configurer les Variables d'Environnement

Dans la section **Environment**, ajoutez ces variables :

```env
NEXT_PUBLIC_FIREBASE_API_KEY=votre-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=votre-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=votre-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=votre-project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=votre-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=votre-app-id
NODE_VERSION=20.11.0
```

**📌 Où trouver ces valeurs ?**

Dans votre fichier `.env.local` local ou dans la console Firebase :
1. Firebase Console → Paramètres du projet → Configuration SDK

---

### 5️⃣ Déployer

1. Cliquez sur **"Create Web Service"**
2. Render va automatiquement :
   - ✅ Cloner votre repo
   - ✅ Installer les dépendances
   - ✅ Builder le projet Next.js
   - ✅ Démarrer l'application

**⏱️ Durée** : 5-10 minutes pour le premier déploiement

---

## 🌐 Accéder à votre application

Une fois le déploiement terminé :

- **URL fournie** : `https://mindlog-xxxx.onrender.com`
- Vous pouvez aussi ajouter un **domaine personnalisé** (payant)

---

## 🔄 Déploiements Automatiques

Render redéploie automatiquement à chaque `git push` sur la branche `main` !

```bash
# Sur votre machine locale
git add .
git commit -m "Update blog"
git push origin main

# Render détecte le push et redéploie automatiquement ✨
```

---

## 🐛 Dépannage

### ❌ Build échoue

**Erreur : "Module not found"**
```bash
# Solution : Vérifier que toutes les dépendances sont dans package.json
npm install --save <package-manquant>
git add package.json package-lock.json
git commit -m "Fix dependencies"
git push
```

**Erreur : "Out of memory"**
```bash
# Le plan gratuit a 512MB de RAM
# Si le build est trop lourd, passez au plan payant
```

---

### ❌ L'app ne démarre pas

**Vérifier les logs** :
1. Dans Render Dashboard → votre service
2. Cliquez sur **"Logs"** (à gauche)
3. Cherchez les erreurs en rouge

**Erreur commune** : Variables d'environnement manquantes
- Vérifiez que toutes les variables Firebase sont bien renseignées

---

### ❌ Images ne s'affichent pas

**Firebase Storage** : Vérifiez les règles de sécurité

```javascript
// firebase.rules
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true; // Lecture publique
      allow write: if request.auth != null; // Écriture authentifiée
    }
  }
}
```

---

## ⚡ Optimisations (Optionnel)

### 1. Activer le mode production

Les variables sont déjà en `NEXT_PUBLIC_*`, donc Next.js est en mode production par défaut.

### 2. Ajouter un domaine personnalisé

1. Dans Render → Settings → Custom Domains
2. Ajoutez votre domaine (ex: `mindlog.com`)
3. Configurez les DNS selon les instructions

### 3. Activer HTTPS

HTTPS est **automatique et gratuit** sur Render ! 🎉

---

## 📊 Monitoring

### Voir les stats

- **Dashboard Render** : CPU, RAM, requêtes
- **Logs en temps réel** : Onglet "Logs"

### Alertes

Render peut vous notifier par email en cas de :
- Déploiement échoué
- Service down
- Dépassement de quota

---

## 💰 Plan Gratuit - Limites

| Ressource | Limite |
|-----------|--------|
| **RAM** | 512 MB |
| **CPU** | Partagé |
| **Bande passante** | 100 GB/mois |
| **Build minutes** | 500 min/mois |
| **Instances** | 1 seule |
| **Sleep après inactivité** | Oui (15 min) ⚠️ |

**⚠️ Important** : Le plan gratuit met l'app en "sleep" après 15 min d'inactivité.
→ Premier visiteur = 30-60 secondes de chargement (cold start)

**Solution** : Passer au plan **Starter (7$/mois)** pour éviter le sleep.

---

## 🎉 C'est terminé !

Votre blog MindLog est maintenant en ligne ! 🚀

**URL de test** : `https://mindlog-xxxx.onrender.com`

**Partagez votre blog** et profitez des déploiements automatiques ! ✨
