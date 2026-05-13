# 🛠️ HakaTech Assistant

**Assistant automatisé pour la gestion de réparation informatique et support client.**

Plateforme complète pour gérer les clients, machines en réparation, chat WhatsApp automatisé, et répondeur téléphonique intelligent.

---

## 📋 Table des matières

- [Fonctionnalités](#-fonctionnalités)
- [Installation](#-installation)
- [Lancement](#-lancement)
- [Accès depuis téléphone](#-accès-depuis-téléphone)
- [Configuration](#-configuration)
- [Déploiement](#-déploiement)
- [Support](#-support)

---

## ✨ Fonctionnalités

### 🎯 Cœur de l'application
- **Tableau de bord** - Vue d'ensemble avec statistiques en temps réel
- **Gestion Clients** - Base de données complète des clients
- **Suivi Machines** - Tracking de réparation avec codes uniques
- **Authentification** - Système de rôles (Admin, Technicien, Client)

### 💬 Communication
- **WhatsApp Automatisé** - Chat avec réponses prédéfinies
- **Répondeur Téléphonique** - Historique des appels et messages
- **Notifications** - Alertes en temps réel

### 🎨 Expérience utilisateur
- **Design moderne** - Interface responsive et intuitive
- **Mode sombre** - Confort visuel (jour/nuit)
- **Optimisation mobile** - Fonctionne sur téléphone et tablette
- **Paramètres personnalisables** - Réponses automatiques modifiables

---

## 🚀 Installation

### Prérequis
- **Node.js** 16+ (télécharger: https://nodejs.org)
- **npm** (inclus avec Node.js)

### Étapes

1. **Installer les dépendances**
   ```bash
   npm run install-app
   ```

2. Ou manuellement:
   ```bash
   cd hakatech-assistant
   npm install
   cd ..
   ```

---

## 🎬 Lancement

### Mode développement
```bash
npm run dev
```

L'app s'ouvrira automatiquement sur: **http://localhost:5174/**

### Mode production (build)
```bash
npm run build
```

Génère le dossier `dist/` prêt pour le déploiement.

### Prévisualiser la version production
```bash
npm run preview
```

---

## 📱 Accès depuis téléphone

### ⭐ Option 1: Via réseau local (WiFi) - RECOMMANDÉ

**Avantages:** Rapide, local, sécurisé | **Temps:** < 2 minutes

**Étape 1:** Trouver ton IP Windows
```powershell
ipconfig
```

Cherche: `IPv4 Address: 192.168.X.X` (exemple: `192.168.1.50`)

**Étape 2:** Sur le téléphone
1. Connecte-toi au **même WiFi** que ton PC
2. Ouvre un navigateur
3. Tape: `http://192.168.1.50:5174`
4. Remplace `192.168.1.50` par **ta vraie IP**

**Identifiants:**
```
Email: admin@hakatech.com
Mot de passe: demo123
```

---

### 🌍 Option 2: Via ngrok (Internet public)

**Avantages:** Accessible de n'importe où | **Temps:** ~ 5 minutes

1. Installer ngrok:
   ```powershell
   choco install ngrok
   ```
   Ou télécharger: https://ngrok.com/download

2. Exposer l'app:
   ```powershell
   ngrok http 5174
   ```

3. Copier l'URL générée et ouvrir sur le téléphone
   ```
   https://xxxxx-xxxx-xx.ngrok.io
   ```

---

### ☁️ Option 3: Vercel (Permanent & Gratuit)

**Avantages:** URL permanente, gratuit | **Temps:** ~ 10 minutes

1. Crée un compte: https://vercel.com
2. Clique "New Project"
3. Connecte ton GitHub
4. Sélectionne ce repository
5. Vercel détecte Vite automatiquement
6. Deploy! 

Ta URL permanente: `https://hakatech-xxx.vercel.app`

---

## ⚙️ Configuration

### Personnaliser les données Tunisie

Les données sont dans `src/context/AppContext.jsx`:

**Localisation:**
- 📍 Tunis, avenue Habib Bourguiba

**Tarifs:**
- 💰 Diagnostic: 35 DT

**Horaires:**
- 🕐 9h-18h30 (lun-sam)

### Modifier les réponses automatiques

1. Accède à **Paramètres** dans l'app
2. Modifie les réponses automatiques
3. Clique **Enregistrer**

---

## 📁 Structure du projet

```
hakatech-assistant/
├── hakatech-assistant/
│   ├── src/
│   │   ├── pages/          # Pages principales
│   │   ├── components/     # Composants réutilisables
│   │   ├── context/        # AppContext (état global)
│   │   ├── hooks/          # useAuth.js
│   │   └── styles/         # CSS
│   └── package.json
├── smartpharma/            # App Flask (optionnelle)
└── package.json            # Scripts root
```

---

## 🌐 Déploiement en production

### Vercel (Recommandé)

```bash
npm run build
# → dossier dist/ créé
# Déploie sur Vercel
```

### Netlify

```bash
npm run build
# Glisse-dépose dist/ sur Netlify
```

### Hébergement manuel

```bash
npm run build
# Upload le dossier dist/ sur ton serveur
```

---

## 📊 Authentification démo

```
Admin: admin@hakatech.com / demo123
Technicien: tech@hakatech.com / demo123
Client: client@hakatech.com / demo123
```

---

## 🛠️ Technologies

- **React 19** - UI framework
- **Vite** - Build tool ultra-rapide
- **React Router 7** - Navigation
- **Tailwind CSS** - Styling
- **Context API** - État global

---

## 📞 Dépannage

### Port déjà utilisé?
```bash
npm run dev -- --port 5175
```

### Pas d'accès depuis téléphone?
- ✅ Même WiFi?
- ✅ IP correcte?
- ✅ Firewall désactivé?
- ✅ Utilise ngrok comme alternative

---

## 📝 Remarque

Si tu exécutes `npm run dev` depuis la racine, le script va lancer le serveur depuis le dossier `hakatech-assistant/hakatech-assistant`.

---

## ✅ Checklist de vérification

- ✅ Application React fonctionnelle
- ✅ Build production réussit
- ✅ Mode responsive (mobile + desktop)
- ✅ Authentification fonctionnelle
- ✅ WhatsApp automatisé intégré
- ✅ Répondeur téléphonique intégré
- ✅ Mode sombre/clair disponible
- ✅ Données Tunisie pré-configurées
- ✅ Accessible depuis téléphone
- ✅ Prêt pour production

---

## 🚀 Prochaines étapes (optionnel)

- [ ] Ajouter authentification Firebase
- [ ] Connecter vraie base de données
- [ ] Intégrer API WhatsApp officielle
- [ ] Système de facturation
- [ ] Export PDF pour devis
- [ ] Notifications SMS/Email

---

**Créé avec ❤️ - HakaTech v1.0 | Tunisie 🇹🇳**

**Besoin d'aide?** Consulte la documentation ou contacte le support.

Bon courage! 🛠️🚀
