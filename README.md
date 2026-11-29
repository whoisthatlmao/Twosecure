import pypandoc

english = r'''<div align="center">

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
> When you first launch the installer, Windows Defender SmartScreen may display a **"Windows protected your PC"** message with the publisher listed as "Unknown publisher".
>
> **This application is not malicious.** This message appears only because the binary has not yet been signed with a commercial code-signing certificate. The complete source code is available here for public review.
>
> **To install anyway:**
> 1. Click **"More info"**
> 2. Click **"Run anyway"**
>
> Code signing is currently being set up through [SignPath.io](https://signpath.io) and will be enabled in a future release.

---

## ✨ Overview

**TwoSecure** is a **100% local** password manager built with Tauri 2 (Rust + React). All your data is encrypted directly on your machine using AES-256-GCM and Argon2id — no servers, no cloud, and no data leaks.

> 🛡️ Designed for users who trust no one but themselves to keep their secrets safe.

---

## 🚀 Features

### 🔒 Core Security
| Feature | Details |
|---|---|
| **AES-256-GCM Encryption** | Authenticated encryption |
| **Argon2id Key Derivation** | Protection against brute-force attacks |
| **100% Local Storage** | No data is sent externally |
| **Automatic Locking** | Vault is locked when the application closes |

### 📂 Entry Management
- **Passwords** — with a built-in strong password generator
- **Bank cards** — secure storage for card numbers
- **Secure notes** — encrypted private notes
- **TOTP 2FA** — OTP codes integrated into password entries
- **2FA backup codes** — encrypted storage for backup codes (e.g. OVH, Google recovery codes, etc.)
- **Favorites** — quick access to your important entries
- **Custom groups** — organize entries into groups with custom colors and icons
- **Entry trash** — securely delete entries with the option to restore them

### 🗄️ File Locker (File Encryption)
- **Local file encryption** — secure any large file using AES-256-GCM
- **Folder organization** — folder hierarchy with breadcrumb navigation
- **Full drag and drop support** — drag and drop files into folders, or onto the breadcrumb to move them back to the root
- **Context menu (right-click)** — rename, download, move, or delete files with a right-click
- **Grid and List views** — switch between a card-based grid and a compact list view
- **Asynchronous performance** — background encryption/decryption with a real-time progress bar
- **Dedicated trash** — soft-delete lets you recover accidentally deleted files before permanently removing them

### 🔍 Security Audit
- Detects **weak** passwords (entropy < 50 bits)
- Detects **reused** passwords
- Overall vault security score
- Automatically excludes bank cards and notes

### 🤖 Telegram Two-Factor Authentication (Optional)
- Confirm vault access through a Telegram bot
- Optional configuration in Settings
- Fully configurable with your own bot token

### ⚙️ Advanced Settings
- **Master password change** with full re-encryption
- **Vault export/import** (encrypted JSON)
- **Vault reset**
- **Automatic updates** through GitHub Releases

### 🖥️ User Experience
- **System tray** icon for quick access
- Modern dark **glassmorphism** interface
- Custom **toast notifications**
- Displays the system **username**
- Window with native Windows **dark theme**

---

## 📋 Changelog

### v0.2.7 — August 25, 2026

#### 🆕 New Features
- **2FA Backup Codes**: Added a dedicated field to the entry creation/editing modal for storing 2FA recovery codes (OVH, Google, GitHub, etc.). They are discreetly displayed as a `Backup Codes ✅` badge in the entry view.
- **Drag and Drop to Root via Breadcrumb**: You can now drag a file or folder directly onto the breadcrumb ("Root" or any parent folder) to move it there instantly, with purple visual feedback.
- **Context menu (right-click)** for File Locker files and folders: Preview, Rename, Download, Move to Trash — available in both Grid and List views, with a glassmorphism design.

#### 🐛 Bug Fixes
- **File Locker drag and drop fixed**: Fixed a critical Windows (WebView2) bug where the "not allowed" cursor (🚫) prevented all file drops. Root cause: Tauri was natively intercepting all drag events before they reached React. Fixed by setting `"dragDropEnabled": false` in `tauri.conf.json`.
- **Long URLs in password cards**: Very long links no longer push action icons (favorite, edit, delete) out of position. URLs are truncated with an ellipsis (`...`), and buttons remain fixed on the right.
- **Internal drag and drop (file → folder)**: Fixed a React stale-closure issue — the `onDragOver` and `onDrop` handlers now use a synchronous `useRef` (`draggingItemRef`) instead of asynchronous state, preventing the value from being `null` when the drop occurs.
- **Modal closing unexpectedly**: Replaced `onClick` with `onMouseDown` on the backdrop of the `EntryModal` and `FileLockerModal` modals. Selecting text inside a modal and releasing the mouse outside it no longer closes the window.
- **Duplicate system tray icon**: Removed the default icon configuration from `tauri.conf.json`. The `TrayIcon` is now managed manually in `lib.rs`, preventing duplicate icons in the system tray.

---

## 🛠️ Tech Stack

### Backend (Rust)
| Technology | Purpose |
|---|---|
| **[Tauri 2](https://tauri.app)** | Cross-platform native framework |
| **[AES-256-GCM](https://docs.rs/aes-gcm)** (`aes-gcm`) | Authenticated encryption |
| **[Argon2id](https://docs.rs/argon2)** (`argon2`) | Master key derivation |
| **[TOTP](https://docs.rs/totp-rs)** (`totp-rs`) | 2FA code generation |
| **[Serde](https://serde.rs)** | JSON serialization |
| **[Reqwest](https://docs.rs/reqwest)** | Telegram API requests |
| **[Rand](https://docs.rs/rand)** | Cryptographically secure random generation |

### Frontend (React / TypeScript)
| Technology | Purpose |
|---|---|
| **[React 18](https://react.dev)** | User interface |
| **[TypeScript](https://www.typescriptlang.org)** | Static typing |
| **[Vite 7](https://vitejs.dev)** | Fast build tool |
| **[Lucide React](https://lucide.dev)** | Modern icons |
| **[@tauri-apps/api](https://tauri.app/v2/api/js/)** | Tauri JS bridge |
| **[@tauri-apps/plugin-updater](https://github.com/tauri-apps/plugins-workspace)** | Automatic updates |
| **Vanilla CSS** | Custom glassmorphism styling |

### Encryption Architecture
```
Master password
        ↓
   Argon2id (32-byte salt, 3 iterations, 64MB memory)
        ↓
   256-bit derived key
        ↓
   AES-256-GCM (random 96-bit nonce per operation)
        ↓
   Encrypted vault (stored in %APPDATA%/twosecure/)
```

---

## 📦 Installation

### Download the Installer
Go to the [Releases](https://github.com/whoisthatlmao/Twosecure/releases) page and download the Windows installer.

```
TwoSecure_x.x.x_x64-setup.exe
```

> [!NOTE]
> If Windows SmartScreen displays a warning, click **"More info"** and then **"Run anyway"**. See the notice at the top of this README.

### Build from Source

**Requirements:**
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

## 🔄 Automatic Updates

TwoSecure supports signed automatic updates through [tauri-plugin-updater](https://github.com/tauri-apps/plugins-workspace/tree/v2/plugins/updater).

- Updates are checked against this GitHub repository (`releases/latest.json`)
- Every update is **cryptographically signed** (minisign)
- The signature is verified **before** installation

---

## 🔐 Security

### Threat Model
TwoSecure protects against:
- ✅ Physical device theft (encrypted vault)
- ✅ Unauthorized access to the Windows session
- ✅ Data leaks to third-party servers (100% local)
- ✅ Dictionary attacks (Argon2id)

TwoSecure does **not** protect against:
- ❌ Malware with access to the process memory
- ❌ Hardware-level keyloggers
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

Distributed under the **MIT** license. See [LICENSE](LICENSE) for more information.

---

<div align="center">

Made with ❤️ and 🦀 Rust by **whoisthatlmao**

*If you find TwoSecure useful, ⭐ the project!*

</div>
'''

# Convert Markdown to a standalone Markdown file while preserving the README's raw Markdown/HTML.
pypandoc.convert_text(english, 'md', format='md', outputfile='/mnt/data/README.en.md', extra_args=['--standalone'])
print("Created /mnt/data/README.en.md")
