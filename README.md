<div align="center">

<img src="src-tauri/icons/128x128.png" alt="TwoSecure Logo" width="120" />

# ðŸ” TwoSecure

**Gestionnaire de mots de passe chiffrÃ©, local et sÃ©curisÃ©**

[![Version](https://img.shields.io/badge/version-0.2.7-a855f7?style=for-the-badge)](https://github.com/whoisthatlmao/Twosecure/releases)
[![Tauri](https://img.shields.io/badge/Tauri-2.0-24c8db?style=for-the-badge&logo=tauri)](https://tauri.app)
[![Rust](https://img.shields.io/badge/Rust-1.80+-f74c00?style=for-the-badge&logo=rust)](https://www.rust-lang.org)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)](https://react.dev)
[![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](LICENSE)

*Vos secrets. Sur votre machine. Nulle part ailleurs.*

</div>

---

> [!WARNING]
> **Avertissement Windows SmartScreen**
>
> Lors du premier lancement de l'installeur, Windows Defender SmartScreen peut afficher un message **"Windows a protÃ©gÃ© votre ordinateur"** avec la mention "Ã‰diteur inconnu".
>
> **Cette application n'est pas malveillante.** Le message apparaÃ®t uniquement parce que le binaire n'est pas encore signÃ© par un certificat de code commercial. Le code source complet est disponible ici pour audit public.
>
> **Pour installer quand mÃªme :**
> 1. Cliquez sur **"Informations complÃ©mentaires"**
> 2. Cliquez sur **"ExÃ©cuter quand mÃªme"**
>
> La signature de code est en cours de mise en place via [SignPath.io](https://signpath.io) et sera active dans une prochaine version.

---

## âœ¨ PrÃ©sentation

**TwoSecure** est un gestionnaire de mots de passe **100% local**, construit avec Tauri 2 (Rust + React). Toutes vos donnÃ©es sont chiffrÃ©es avec AES-256-GCM et Argon2id directement sur votre machine â€” aucun serveur, aucun cloud, aucune fuite possible.

> ðŸ›¡ï¸ ConÃ§u pour les utilisateurs qui ne font confiance Ã  personne d'autre qu'eux-mÃªmes pour garder leurs secrets.

---

## ðŸš€ FonctionnalitÃ©s

### ðŸ”’ SÃ©curitÃ© de base
| FonctionnalitÃ© | DÃ©tail |
|---|---|
| **Chiffrement AES-256-GCM** | Chiffrement authentifiÃ© de bout en bout |
| **DÃ©rivation Argon2id** | Protection contre les attaques brute-force |
| **Stockage 100% local** | Aucune donnÃ©e envoyÃ©e Ã  l'extÃ©rieur |
| **Verrouillage automatique** | Coffre verrouillÃ© quand l'application se ferme |

### ðŸ“‚ Gestion des entrÃ©es
- **Mots de passe** â€” avec gÃ©nÃ©rateur de mots de passe fort intÃ©grÃ©
- **Cartes bancaires** â€” stockage sÃ©curisÃ© des numÃ©ros de carte
- **Notes sÃ©curisÃ©es** â€” notes privÃ©es chiffrÃ©es
- **2FA TOTP** â€” codes OTP intÃ©grÃ©s dans les entrÃ©es de mots de passe
- **Codes de secours 2FA** â€” stockage chiffrÃ© des backup codes (ex: codes de rÃ©cupÃ©ration OVH, Google, etc.)
- **Favoris** â€” accÃ¨s rapide Ã  vos entrÃ©es importantes
- **Groupes personnalisÃ©s** â€” organisation des entrÃ©es par groupes avec couleur et icÃ´ne
- **Corbeille des entrÃ©es** â€” suppression sÃ©curisÃ©e avec restauration possible

### ðŸ—„ï¸ File Locker (Chiffrement de Fichiers)
- **Chiffrement local de fichiers** â€” SÃ©curisez n'importe quel fichier lourd avec AES-256-GCM
- **Organisation en dossiers** â€” Arborescence de dossiers avec navigation par fil d'Ariane (breadcrumb)
- **Drag & Drop complet** â€” Glissez-dÃ©posez des fichiers dans des dossiers, ou sur le breadcrumb pour les remonter Ã  la racine
- **Menu contextuel (clic droit)** â€” Renommer, tÃ©lÃ©charger, dÃ©placer ou supprimer en un clic droit
- **Vues Grille & Liste** â€” Passez d'une vue en carte Ã  une vue en liste compacte
- **Performances asynchrones** â€” Chiffrement/dÃ©chiffrement en tÃ¢che de fond avec barre de progression en temps rÃ©el
- **Corbeille dÃ©diÃ©e** â€” Soft-delete pour rÃ©cupÃ©rer vos fichiers effacÃ©s par erreur avant suppression dÃ©finitive

### ðŸ” Audit de sÃ©curitÃ©
- DÃ©tection des mots de passe **faibles** (entropie < 50 bits)
- DÃ©tection des mots de passe **rÃ©utilisÃ©s**
- Score de sÃ©curitÃ© global du coffre
- Exclusion automatique des cartes bancaires et notes

### ðŸ¤– Double Authentification Telegram (optionnel)
- Confirmation d'ouverture du coffre via bot Telegram
- Configuration optionnelle dans les ParamÃ¨tres
- EntiÃ¨rement configurable avec votre propre bot token

### âš™ï¸ ParamÃ¨tres avancÃ©s
- **Changement du mot de passe maÃ®tre** avec re-chiffrement complet
- **Export/Import** du coffre (JSON chiffrÃ©)
- **RÃ©initialisation** du coffre
- **Mise Ã  jour automatique** via GitHub Releases

### ðŸ–¥ï¸ ExpÃ©rience utilisateur
- IcÃ´ne dans la **barre des tÃ¢ches** (tray icon) pour accÃ¨s rapide
- Interface **glassmorphism** sombre et moderne
- **Notifications toast** personnalisÃ©es
- Affichage du **nom d'utilisateur** du systÃ¨me
- FenÃªtre avec **thÃ¨me sombre** natif Windows

---

## ðŸ“‹ Changelog

### v0.2.7 â€” 25 aoÃ»t 2026

#### ðŸ†• Nouvelles fonctionnalitÃ©s
- **Codes de secours 2FA (Backup Codes)** : Ajout d'un champ dÃ©diÃ© dans la modale de crÃ©ation/Ã©dition d'entrÃ©e pour stocker les codes de rÃ©cupÃ©ration 2FA (OVH, Google, GitHub...). AffichÃ© discrÃ¨tement comme badge `Codes de secours âœ…` dans la vue de l'entrÃ©e.
- **Drag & Drop vers la racine via le Breadcrumb** : Il est dÃ©sormais possible de glisser un fichier ou dossier directement sur le fil d'Ariane ("Racine" ou tout dossier parent) pour l'y dÃ©placer instantanÃ©ment, avec retour visuel violet.
- **Menu contextuel (clic droit)** sur les fichiers et dossiers du File Locker : AperÃ§u, Renommer, TÃ©lÃ©charger, Mettre Ã  la corbeille â€” disponible en vue Grille et en vue Liste, avec design glassmorphism.

#### ðŸ› Corrections de bugs
- **Drag & Drop File Locker corrigÃ©** : RÃ©solution du bug critique sur Windows (WebView2) oÃ¹ le curseur "interdit" (ðŸš«) empÃªchait tout dÃ©pÃ´t. Cause racine : Tauri interceptait nativement tous les events drag avant React. CorrigÃ© via `"dragDropEnabled": false` dans `tauri.conf.json`.
- **URL longue dans les cartes de mots de passe** : Les liens trÃ¨s longs ne dÃ©calent plus les icÃ´nes d'action (favoris, Ã©diter, supprimer). L'URL est tronquÃ©e avec ellipsis (`...`) et les boutons restent fixes Ã  droite.
- **Drag & Drop interne (fichier â†’ dossier)** : Correction du stale closure React â€” les handlers `onDragOver` et `onDrop` utilisent maintenant un `useRef` synchrone (`draggingItemRef`) au lieu du state asynchrone pour Ã©viter que la valeur soit `null` au moment du drop.
- **Modale qui se ferme inopinÃ©ment** : Remplacement de `onClick` par `onMouseDown` sur le backdrop des modales `EntryModal` et `FileLockerModal`. SÃ©lectionner du texte dans la modale et relÃ¢cher Ã  l'extÃ©rieur ne ferme plus la fenÃªtre.
- **IcÃ´ne en double dans la barre des tÃ¢ches** : Suppression de la configuration d'icÃ´ne par dÃ©faut dans `tauri.conf.json`. Le `TrayIcon` est maintenant gÃ©rÃ© manuellement dans `lib.rs`, ce qui Ã©vite le doublon dans la barre systÃ¨me.

---

## ðŸ› ï¸ Stack Technique

### Backend (Rust)
| Technologie | RÃ´le |
|---|---|
| **[Tauri 2](https://tauri.app)** | Framework natif multi-plateforme |
| **[AES-256-GCM](https://docs.rs/aes-gcm)** (`aes-gcm`) | Chiffrement authentifiÃ© |
| **[Argon2id](https://docs.rs/argon2)** (`argon2`) | DÃ©rivation de clÃ© maÃ®tre |
| **[TOTP](https://docs.rs/totp-rs)** (`totp-rs`) | GÃ©nÃ©ration de codes 2FA |
| **[Serde](https://serde.rs)** | SÃ©rialisation JSON |
| **[Reqwest](https://docs.rs/reqwest)** | Appels API Telegram |
| **[Rand](https://docs.rs/rand)** | GÃ©nÃ©ration cryptographique alÃ©atoire |

### Frontend (React / TypeScript)
| Technologie | RÃ´le |
|---|---|
| **[React 18](https://react.dev)** | Interface utilisateur |
| **[TypeScript](https://www.typescriptlang.org)** | Typage fort |
| **[Vite 7](https://vitejs.dev)** | Build tool ultra-rapide |
| **[Lucide React](https://lucide.dev)** | IcÃ´nes modernes |
| **[@tauri-apps/api](https://tauri.app/v2/api/js/)** | Bridge Tauri JS |
| **[@tauri-apps/plugin-updater](https://github.com/tauri-apps/plugins-workspace)** | Mise Ã  jour automatique |
| **Vanilla CSS** | Styles glassmorphism personnalisÃ©s |

### Architecture de chiffrement
```
Mot de passe maÃ®tre
        â†“
   Argon2id (salt 32 bytes, 3 passes, 64MB mÃ©moire)
        â†“
   ClÃ© dÃ©rivÃ©e 256-bit
        â†“
   AES-256-GCM (nonce alÃ©atoire 96-bit par opÃ©ration)
        â†“
   Vault chiffrÃ© (stockÃ© dans %APPDATA%/twosecure/)
```

---

## ðŸ“¦ Installation

### TÃ©lÃ©charger l'installeur
Rendez-vous sur la page [Releases](https://github.com/whoisthatlmao/Twosecure/releases) et tÃ©lÃ©chargez l'installeur Windows.

```
TwoSecure_x.x.x_x64-setup.exe
```

> [!NOTE]
> Si Windows SmartScreen affiche un avertissement, cliquez sur **"Informations complÃ©mentaires"** puis **"ExÃ©cuter quand mÃªme"**. Voir la note en haut de ce README.

### Compiler depuis les sources

**PrÃ©requis :**
- [Rust](https://www.rust-lang.org/tools/install) 1.80+
- [Node.js](https://nodejs.org) 18+
- [Visual Studio C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)

```bash
# Cloner le repo
git clone https://github.com/whoisthatlmao/Twosecure.git
cd Twosecure

# Installer les dÃ©pendances
npm install

# Lancer en mode dÃ©veloppement
npm run tauri dev

# Compiler en production
npm run tauri build
```

---

## ðŸ”„ Mise Ã  jour automatique

TwoSecure supporte les mises Ã  jour automatiques signÃ©es via [tauri-plugin-updater](https://github.com/tauri-apps/plugins-workspace/tree/v2/plugins/updater).

- Les mises Ã  jour sont vÃ©rifiÃ©es depuis ce dÃ©pÃ´t GitHub (`releases/latest.json`)
- Chaque mise Ã  jour est **signÃ©e cryptographiquement** (minisign)
- La vÃ©rification de la signature se fait **avant** l'installation

---

## ðŸ” SÃ©curitÃ©

### ModÃ¨le de menace
TwoSecure protÃ¨ge contre :
- âœ… Vol physique de l'appareil (coffre chiffrÃ©)
- âœ… AccÃ¨s non autorisÃ© Ã  la session Windows
- âœ… Fuites vers des serveurs tiers (100% local)
- âœ… Attaques par dictionnaire (Argon2id)

TwoSecure ne protÃ¨ge **pas** contre :
- âŒ Malware ayant accÃ¨s Ã  la mÃ©moire du processus
- âŒ Keyloggers au niveau matÃ©riel
- âŒ Compromission de votre session Windows active

### Stockage des donnÃ©es
```
Windows: %APPDATA%\com.twosecure.app\
â”œâ”€â”€ vault.enc      # Coffre chiffrÃ© (AES-256-GCM)
â”œâ”€â”€ index.enc      # Index du File Locker chiffrÃ©
â””â”€â”€ config.json    # Configuration Telegram (non chiffrÃ©e)
```

---

## ðŸ¤ Contribution

Les contributions sont les bienvenues !

1. Fork le projet
2. CrÃ©ez votre branche (`git checkout -b feature/ma-fonctionnalite`)
3. Committez vos changements (`git commit -m 'Ajout de ma fonctionnalitÃ©'`)
4. Poussez sur la branche (`git push origin feature/ma-fonctionnalite`)
5. Ouvrez une Pull Request

---

## ðŸ“„ Licence

DistribuÃ© sous licence **MIT**. Voir [LICENSE](LICENSE) pour plus d'informations.

---

<div align="center">

Fait avec â¤ï¸ et Rust par **whoisthatlmao**

*Si TwoSecure vous est utile, â­ le projet !*

</div>

