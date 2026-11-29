<div align="center">

<img src="src-tauri/icons/128x128.png" alt="TwoSecure Logo" width="120" />

# 🔐 TwoSecure

**Encrypted, local, and secure password manager**

[![Version](https://img.shields.io/badge/version-0.2.7-a855f7?style=for-the-badge)](https://github.com/whoisthatlmao/Twosecure/releases)
[![Tauri](https://img.shields.io/badge/Tauri-2.0-24c8db?style=for-the-badge&logo=tauri)](https://tauri.app)
[![Rust](https://img.shields.io/badge/Rust-1.80+-f74c00?style=for-the-badge&logo=rust)](https://www.rust-lang.org)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)](https://react.dev)
[![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](LICENSE)

*Your secrets. On your machine. Nowhere else.*

</div>

---

> [!WARNING]
> **Windows SmartScreen Warning**
>
> When launching the installer for the first time, Windows Defender SmartScreen may display a **"Windows protected your PC"** message stating *"Unknown publisher"*.
>
> **This application is not malicious.** The message appears solely because the binary is not yet signed with a commercial code signing certificate. The full source code is available here for public audit.
>
> **To install anyway:**
> 1. Click **"More info"**
> 2. Click **"Run anyway"**
>
> Code signing is currently being set up via [SignPath.io](https://signpath.io) and will be active in an upcoming release.

---

## ✨ Overview

**TwoSecure** is a **100% local** password manager built with Tauri 2 (Rust + React). All your data is encrypted with AES-256-GCM and Argon2id directly on your machine — no servers, no cloud, no possible leaks.

> 🛡️ Built for users who trust no one else with their secrets.

---

## 🚀 Features

### 🔒 Core Security
| Feature | Details |
|---|---|
| **AES-256-GCM Encryption** | End-to-end authenticated encryption |
| **Argon2id Key Derivation** | Protection against brute-force attacks |
| **100% Local Storage** | No data sent externally |
| **Auto-Lock** | Vault locked when the application closes |

### 📂 Entry Management
- **Passwords** — with a built-in strong password generator
- **Credit Cards** — secure storage for card numbers
- **Secure Notes** — encrypted private notes
- **2FA TOTP** — built-in OTP codes inside password entries
- **2FA Backup Codes** — encrypted storage for recovery codes (e.g., OVH, Google, etc.)
- **Favorites** — quick access to your important entries
- **Custom Groups** — organize entries into groups with custom colors and icons
- **Entry Trash** — safe deletion with restore support

### 🗄️ File Locker (File Encryption)
- **Local File Encryption** — Secure any large file with AES-256-GCM
- **Folder Organization** — Folder tree with breadcrumb navigation
- **Full Drag & Drop** — Drag and drop files into folders, or onto the breadcrumb to move them back to the root
- **Context Menu (Right-Click)** — Rename, download, move, or delete with a right-click
- **Grid & List Views** — Switch between a card grid view and a compact list view
- **Async Performance** — Background encryption/decryption with a real-time progress bar
- **Dedicated Trash** — Soft-delete to recover accidentally deleted files before permanent deletion

### 🔍 Security Audit
- Detection of **weak** passwords (entropy < 50 bits)
- Detection of **reused** passwords
- Overall vault security score
- Automatic exclusion of credit cards and notes

### 🤖 Telegram Two-Factor Authentication (Optional)
- Vault unlock confirmation via a Telegram bot
- Optional configuration in Settings
- Fully configurable with your own bot token

### ⚙️ Advanced Settings
- **Master Password Change** with full re-encryption
- **Vault Export/Import** (encrypted JSON)
- **Vault Reset**
- **Automatic Updates** via GitHub Releases

### 🖥️ User Experience
- **System Tray** icon for quick access
- Modern dark **glassmorphism** interface
- Custom **toast notifications**
- System **username** display
- Native Windows **dark mode** window

---

## 📋 Changelog

### v0.2.7 — August 25, 2026

#### 🆕 New Features
- **2FA Backup Codes**: Added a dedicated field in the entry creation/edit modal to store 2FA recovery codes (OVH, Google, GitHub, etc.). Discreetly displayed as a `Backup codes ✅` badge in the entry view.
- **Drag & Drop to Root via Breadcrumb**: You can now drag a file or folder directly onto the breadcrumb ("Root" or any parent folder) to move it there instantly, with purple visual feedback.
- **Context Menu (Right-Click)** on File Locker files and folders: Preview, Rename, Download, Move to trash — available in both Grid and List views, with a glassmorphism design.

#### 🐛 Bug Fixes
- **File Locker Drag & Drop Fixed**: Resolved a critical bug on Windows (WebView2) where the "prohibited" cursor (🚫) blocked drops. Root cause: Tauri natively intercepted all drag events before React. Fixed via `"dragDropEnabled": false` in `tauri.conf.json`.
- **Long URLs in Password Cards**: Very long URLs no longer push action icons (favorite, edit, delete) out of alignment. URLs are truncated with an ellipsis (`...`) while action buttons stay fixed on the right.
- **Internal Drag & Drop (file → folder)**: Fixed a React stale closure — `onDragOver` and `onDrop` handlers now use a synchronous `useRef` (`draggingItemRef`) instead of asynchronous state so the value isn't `null` at drop time.
- **Modal Closing Unexpectedly**: Replaced `onClick` with `onMouseDown` on the backdrop of `EntryModal` and `FileLockerModal`. Selecting text inside a modal and releasing the mouse outside no longer closes the window.
- **Duplicate System Tray Icon**: Removed the default tray icon configuration in `tauri.conf.json`. `TrayIcon` is now managed manually in `lib.rs`, preventing duplicate icons in the system tray.

---

## 🛠️ Tech Stack

### Backend (Rust)
| Technology | Role |
|---|---|
| **[Tauri 2](https://tauri.app)** | Cross-platform native framework |
| **[AES-256-GCM](https://docs.rs/aes-gcm)** (`aes-gcm`) | Authenticated encryption |
| **[Argon2id](https://docs.rs/argon2)** (`argon2`) | Master key derivation |
| **[TOTP](https://docs.rs/totp-rs)** (`totp-rs`) | 2FA code generation |
| **[Serde](https://serde.rs)** | JSON serialization |
| **[Reqwest](https://docs.rs/reqwest)** | Telegram API requests |
| **[Rand](https://docs.rs/rand)** | Cryptographically secure random generation |

### Frontend (React / TypeScript)
| Technology | Role |
|---|---|
| **[React 18](https://react.dev)** | User interface |
| **[TypeScript](https://www.typescriptlang.org)** | Strong typing |
| **[Vite 7](https://vitejs.dev)** | Ultra-fast build tool |
| **[Lucide React](https://lucide.dev)** | Modern icons |
| **[@tauri-apps/api](https://tauri.app/v2/api/js/)** | Tauri JS bridge |
| **[@tauri-apps/plugin-updater](https://github.com/tauri-apps/plugins-workspace)** | Automatic updates |
| **Vanilla CSS** | Custom glassmorphism styles |

### Encryption Architecture
```
Master Password
      ↓
 Argon2id (32-byte salt, 3 iterations, 64MB memory)
      ↓
 Derived 256-bit Key
      ↓
 AES-256-GCM (random 96-bit nonce per operation)
      ↓
 Encrypted Vault (stored in %APPDATA%/twosecure/)
```

---

## 📦 Installation

### Download the Installer
Go to the [Releases](https://github.com/whoisthatlmao/Twosecure/releases) page and download the Windows installer.

```
TwoSecure_x.x.x_x64-setup.exe
```

> [!NOTE]
> If Windows SmartScreen displays a warning, click **"More info"** then **"Run anyway"**. See the note at the top of this README.

### Build from Source

**Prerequisites:**
- [Rust](https://www.rust-lang.org/tools/install) 1.80+
- [Node.js](https://nodejs.org) 18+
- [Visual Studio C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)

```bash
# Clone the repository
git clone https://github.com/whoisthatlmao/Twosecure.git
cd Twosecure

# Install dependencies
npm install

# Run in development mode
npm run tauri dev

# Build for production
npm run tauri build
```

---

## 🔄 Auto-Updates

TwoSecure supports signed automatic updates via [tauri-plugin-updater](https://github.com/tauri-apps/plugins-workspace/tree/v2/plugins/updater).

- Updates are checked from this GitHub repository (`releases/latest.json`)
- Every update is **cryptographically signed** (minisign)
- Signature verification happens **before** installation

---

## 🔐 Security

### Threat Model
TwoSecure protects against:
- ✅ Physical theft of the device (encrypted vault)
- ✅ Unauthorized access to your Windows session
- ✅ Leaks to third-party servers (100% local)
- ✅ Dictionary attacks (Argon2id)

TwoSecure does **not** protect against:
- ❌ Malware with access to process memory
- ❌ Hardware keyloggers
- ❌ Compromise of your active Windows session

### Data Storage
```
Windows: %APPDATA%\com.twosecure.app\
├── vault.enc      # Encrypted vault (AES-256-GCM)
├── index.enc      # Encrypted File Locker index
└── config.json    # Telegram configuration (unencrypted)
```

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the project
2. Create your branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -m 'Add my feature'`)
4. Push to the branch (`git push origin feature/my-feature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT** License. See [LICENSE](LICENSE) for more information.

---

<div align="center">

Made with ❤️ and 🦀 Rust by **whoisthatlmao**

*If TwoSecure is useful to you, ⭐ the project!*

</div>
~~~~[cite: 1]
