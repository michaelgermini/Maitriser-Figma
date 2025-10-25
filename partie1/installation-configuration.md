# Installation et configuration de Figma

## Prérequis système

Avant d'installer Figma, vérifiez que votre système répond aux exigences minimales :

### 💻 **Configuration minimale**
- **OS** : Windows 10+, macOS 10.15+, Linux (Ubuntu 18.04+)
- **RAM** : 8 GB minimum (16 GB recommandé)
- **Processeur** : Intel i5 ou équivalent
- **Connexion internet** : Haut débit (essentiel pour la collaboration)

### 🌐 **Navigateurs supportés**
- **Chrome** 88+ (recommandé)
- **Firefox** 85+
- **Safari** 14+ (macOS uniquement)
- **Edge** 88+

## Installation de Figma

### 🚀 **Méthode 1 : Application web (recommandée)**

**Avantages :**
- Pas d'installation requise
- Mises à jour automatiques
- Accès partout, tout le temps
- Synchronisation instantanée

**Étapes :**
1. Rendez-vous sur [figma.com](https://figma.com)
2. Cliquez sur **"Get started"**
3. Créez un compte ou connectez-vous
4. Commencez à designer !

### 💾 **Méthode 2 : Application desktop**

**Avantages :**
- Performance optimisée
- Raccourcis clavier étendus
- Mode hors ligne partiel
- Notifications système

#### Installation Windows
```bash
# Téléchargement depuis le site officiel
1. Allez sur figma.com/downloads
2. Téléchargez Figma Desktop
3. Lancez l'installateur
4. Suivez les instructions
```

#### Installation macOS
```bash
# Via le site officiel ou Homebrew
brew install --cask figma
```

#### Installation Linux
```bash
# Via Snap
sudo snap install figma-linux

# Ou via AppImage (recommandé)
wget https://github.com/Figma-Linux/figma-linux/releases/download/v0.10.0/figma-linux_0.10.0_linux_amd64.AppImage
chmod +x figma-linux_*.AppImage
```

## Configuration initiale

### 🔐 **Création du compte**

1. **Rendez-vous sur figma.com**
2. **Cliquez sur "Sign up"**
3. **Choisissez votre type de compte :**
   - **Personnel** : Gratuit, 3 fichiers
   - **Professional** : 12$/mois, fonctionnalités avancées
   - **Organization** : Tarifs entreprise

### ⚙️ **Paramètres essentiels**

#### Interface utilisateur
```figma
Préférences → Interface
- Thème : Clair/Sombre/Auto
- Langue : Français/Anglais
- Taille de l'interface : Compact/Confortable
```

#### Performance
```figma
Préférences → Performance
- Qualité d'affichage : Automatique/HD
- Animations : Activées/Désactivées
- Cache : Vider si problèmes
```

#### Collaboration
```figma
Préférences → Collaboration
- Notifications : Email/Push/Both
- Commentaires : Auto-watch/Off
- Sharing : Public/Private par défaut
```

## Configuration avancée

### 🔧 **Variables d'environnement**

#### Windows
```powershell
# Ajouter au PATH
setx FIGMA_APP_DATA "%APPDATA%\Figma"

# Variables de performance
setx FIGMA_MAX_TEXTURE_SIZE "4096"
```

#### macOS
```bash
# Configuration via terminal
defaults write com.figma.Desktop maxRecentFiles -int 50
defaults write com.figma.Desktop autoSaveInterval -float 30
```

### 🌐 **Configuration réseau**

#### Proxy d'entreprise
```figma
Préférences → Network
- Proxy : Manuel/Auto/Pas de proxy
- Ports : 80, 443 (standard)
- Authentification si nécessaire
```

#### VPN et sécurité
- **Ports requis** : 443 (HTTPS), 80 (HTTP)
- **Domaine** : *.figma.com, *.figmausercontent.com
- **Protocoles** : WebSocket, HTTP/2

## Intégrations et plugins

### 📦 **Installation des plugins essentiels**

#### Via le Community
1. **Menu → Plugins → Manage plugins**
2. **Browse all plugins**
3. **Recherchez et installez :**
   - **Unsplash** : Images gratuites
   - **Iconify** : Icônes vectorielles
   - **Stark** : Accessibilité
   - **Autoflow** : Connexions automatiques

#### Installation manuelle
```bash
# Plugins locaux (avancé)
1. Développez votre plugin
2. Plugins → Development → Import plugin
3. Testez et validez
```

### 🔗 **Intégrations tierces**

#### Slack
```figma
1. Installez Figma for Slack
2. Connectez votre workspace
3. Configurez les notifications
```

#### Jira/Asana
```figma
1. Applications → Browse apps
2. Installez l'intégration
3. Configurez les webhooks
```

#### VS Code
```bash
# Extension Figma for VS Code
ext install figma.figma-vscode-extension
```

## Optimisation des performances

### 🖥️ **Configuration système**

#### Windows
```powershell
# Optimisations PowerShell
powercfg -setactive SCHEME_MIN  # Mode performance
Set-ProcessAffinity -ProcessName Figma -Affinity 0xFF
```

#### macOS
```bash
# Optimisations Terminal
sudo nvram boot-args="serverperfmode=1"
defaults write NSGlobalDomain NSAppSleepDisabled -bool YES
```

### 🎨 **Paramètres Figma**

#### Qualité d'affichage
```figma
Préférences → Rendering
- Anti-aliasing : 4x/8x/16x
- Texture compression : ON/OFF
- GPU acceleration : Auto/Force/Disable
```

#### Mémoire et cache
```figma
Préférences → Advanced
- Max undo steps : 50-200
- Auto-save interval : 30s-5min
- Clear cache : Weekly/Monthly
```

## Configuration pour équipes

### 👥 **Setup d'organisation**

#### Création d'équipe
```figma
1. Account Settings → Teams
2. Create new team
3. Invite members
4. Set permissions
```

#### Rôles et permissions
```figma
Admin : Tous droits
Editor : Création/Modification
Viewer : Consultation seule
```

### 🔒 **Sécurité et conformité**

#### Authentification
- **SSO** : SAML 2.0 support
- **2FA** : Obligatoire pour équipes
- **IP restrictions** : Limiter l'accès

#### Conformité
- **GDPR** : Données européennes
- **SOX** : Contrôles financiers
- **ISO 27001** : Sécurité certifiée

## Configuration des raccourcis clavier

### ⌨️ **Raccourcis essentiels**

#### Navigation
```figma
Ctrl/Cmd + 1-9 : Onglets de calques
Ctrl/Cmd + Shift + H : Masquer interface
Ctrl/Cmd + / : Recherche de commandes
```

#### Outils
```figma
V : Sélection
T : Texte
R : Rectangle
O : Ellipse
```

#### Édition
```figma
Ctrl/Cmd + D : Dupliquer
Ctrl/Cmd + G : Grouper
Ctrl/Cmd + Shift + G : Dégrouper
```

### 🎯 **Personnalisation**

#### Créer vos raccourcis
```figma
Préférences → Keyboard shortcuts
1. Recherchez la commande
2. Cliquez sur "Add shortcut"
3. Appuyez sur la combinaison souhaitée
```

#### Exporter la configuration
```json
{
  "shortcuts": {
    "duplicate": "Ctrl+D",
    "group": "Ctrl+G",
    "frame": "Ctrl+Alt+G"
  }
}
```

## Résolution des problèmes courants

### 🔍 **Problèmes de connexion**

#### Vérification réseau
```bash
# Test de connectivité
ping figma.com
traceroute figma.com
```

#### Reset des paramètres
```figma
Help → Troubleshooting → Reset application data
```

### 🐛 **Problèmes de performance**

#### Diagnostic
```figma
Help → Troubleshooting → Run diagnostics
- Check GPU acceleration
- Verify memory usage
- Test network speed
```

#### Optimisations
```bash
# Nettoyage système
1. Vider le cache navigateur
2. Fermer autres applications
3. Redémarrer Figma
```

### 💾 **Problèmes de synchronisation**

#### Vérification fichiers
```figma
File → Check for updates
Account → Sync settings
```

#### Récupération
```bash
# Via le site web si app défaillante
1. Allez sur figma.com
2. Files → Recently opened
3. Continue working
```

## Configuration mobile et tablette

### 📱 **Figma Mirror**

#### Installation iOS
```bash
1. App Store → Figma Mirror
2. Connectez le même compte
3. Mirror your designs
```

#### Installation Android
```bash
1. Google Play → Figma Mirror
2. Pair with desktop app
3. Real-time preview
```

### 🎨 **Configuration tablette graphique**

#### Wacom/Apple Pencil
```figma
Préférences → Input devices
- Pressure sensitivity : ON
- Tilt recognition : ON
- Palm rejection : ON
```

## Sauvegarde et récupération

### 💾 **Stratégie de sauvegarde**

#### Automatique
- **Cloud sync** : Toutes les 30 secondes
- **Version history** : 30 jours gratuits
- **Team libraries** : Sauvegarde centralisée

#### Manuel
```bash
# Export local
File → Export → Local backup (.fig)
# Stockage recommandé : Drive/Dropbox/OneDrive
```

### 🔄 **Récupération d'urgence**

#### Via l'interface web
```figma
1. figma.com → Files
2. Right-click → Restore from trash
3. Check version history
```

#### Support technique
```figma
Help → Contact support
- Provide file URL
- Describe the issue
- Attach screenshots
```

## Conclusion

Votre environnement Figma est maintenant configuré de manière optimale ! Prenez le temps de personnaliser les raccourcis et paramètres selon vos préférences de travail.

> **Rappel :** Figma évolue rapidement. Pensez à vérifier régulièrement les mises à jour dans Help → What's new.

## Exercice : Configurez votre environnement

**Temps estimé : 30 minutes**

1. **Installez** Figma (web ou desktop)
2. **Créez** votre compte et configurez les paramètres
3. **Installez** 3 plugins essentiels
4. **Personnalisez** vos raccourcis clavier
5. **Testez** les différentes fonctionnalités

**Vérification :**
- ✅ Interface en français
- ✅ Thème configuré
- ✅ Plugins installés
- ✅ Raccourcis fonctionnels
- ✅ Premier fichier créé

---

*Dans le prochain chapitre, nous explorerons l'interface de Figma en détail.*
