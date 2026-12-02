# SYN Messenger Desktop

SYN Messenger Desktop tracks Element Web/Desktop and ships under the upstream AGPLv3 option.

## Baseline

- Upstream: `element-hq/element-web`
- Initial tag: `v1.12.27`
- Desktop bundle ID: `app.syn.messenger.desktop`
- Product name: `SYN Messenger`

## iOS parity map

Desktop configuration carries SYN branding, iconography, generic Matrix.org onboarding, arbitrary homeserver login, SYN permalinks, support/legal links, default dark styling, and Retro 1/Retro 2 themes. Element Desktop already provides room-avatar editing, presence UI, desktop notifications, and room-level appearance controls.

Encrypted rooms work in 0.1.0. Local full-text search inside encrypted message history does not: the release omits the optional native `matrix-seshat` module.

Watch transport, iOS notification-service rendering, Apple communication notifications, and SwiftUI wallpaper storage are platform-specific and are not copied into Electron.

## Current desktop and web release

[macOS0.1.15](docs/SYNDICATE_MACOS_NOTIFICATIONS_0.1.15.md) fixes stale room-mute decisions and silent wake/resume catch-up. Its signed/notarized universal installer and native update feed are published. Web and Windows/Linux remain on0.1.14; other platforms are unchanged.

[0.1.14](docs/SYNDICATE_SUITE_0.1.14.md) brings web/macOS/Windows/Linux onto the adaptive conversation rail and latest shared Matrix room-mute baseline. Browser-only phone dialog sizing lives in the PWA shell. Signed/notarized Mac DMG/ZIP, unsigned-preview Windows EXE/MSI, Linux DEB/portable packages, public source, matching checksums and update feeds are published. Existing profiles and pinned update trust identity are retained; old0.1.10 direct-origin bridge endpoints remain. Native upgrade and public delivery evidence, custom CLI profile relaunch limitations and unverified physical-device scope are in the release receipt. iOS/Watch, Android and Loader are unchanged.

## Roadmap

### Cross-platform GIF picker parity

- Windows/Linux 0.1.9 ship the GIPHY picker from macOS 0.1.8. Android and future clients remain roadmap items.
- Inject the production GIPHY API key through each platform's release configuration without committing the credential.
- Verify search, trending GIFs, attribution, upload behavior, and encrypted-room delivery on every supported platform before publishing.
- Windows/Linux 0.1.9 builds use the same customized renderer as macOS, with required release-key injection. Android remains a separate parity item.

### Automatic updates

- macOS clients poll `https://synmessenger.com/desktop/update/macos/releases.json` after launch and hourly.
- Signed updates download in the background and expose the existing **Restart to Update** action.
- Publish the notarized universal ZIP and release metadata atomically; retain the DMG for first-time installation.
- A desktop release is not complete when only the download-page DMG is published. Before announcing a release, verify the live feed's `currentRelease`, the updater ZIP URL, its full SHA-256, byte-range support, and an upgrade check from the previous installed version.
- Upload the ZIP to a temporary filename first, verify it on the server, rename it into place, and replace `releases.json` last. This prevents field clients from seeing a partial or missing payload.
- Never point SYN builds at Element's upstream update feed.

### Native encrypted-room search

- Add supported Rust toolchain and build `matrix-seshat` for both `arm64` and `x86_64`.
- Package universal native module without weakening hardened-runtime settings.
- Sign and notarize native library with rest of app bundle.
- Test indexing, search after restart, database migration, and recovery on Apple Silicon and Intel.
- Ship only after mounted-DMG Gatekeeper verification passes.

## Build

From `apps/desktop`:

```sh
pnpm install --frozen-lockfile --filter element-desktop
pnpm --filter element-web build
VERSION=0.1.9 GIPHY_API_KEY=<deployment-key> node scripts/package-syndicate-web.ts
cp syn/release/build.json variant.json
VARIANT_PATH=syn/release/build.json pnpm run build
```

## Windows/Linux 0.1.9 parity release

Build customized renderer from this checkout, never upstream prebuilt Element. Package script requires deployment key, records source commit, verifies packed configuration. Actions inject repository GIPHY_API_KEY secret; no credential in source.

Parity: GIF search/trending/attribution through Matrix media upload (including encrypted rooms), URL/image previews, unread notification badges, Syndicate identity and existing-profile preservation. Native encrypted-history search remains the separate roadmap above.

Windows EXE/Squirrel installs poll `/desktop/update/win32/x64/RELEASES`; publish complete `.nupkg` before RELEASES. MSI installations do not use Squirrel automatic updates. Linux DEB/tar.gz do not support Electron auto-update; users install the new package. Do not claim automatic Linux delivery.

Linux packaging hyphenates the runtime name to `SYN-Messenger`. Profile fallback accepts that identity and preserves `Syndicate` as the Linux keyring identity when retaining a 0.1.5 profile. Keep this before safeStorage initialization; never copy, reset or re-encrypt profile stores to work around naming changes. Named profiles remain isolated.

Verified desktop release procedure, artifacts, source checkpoints and acceptance: [0.1.9 release runbook](docs/SYNDICATE_DESKTOP_0.1.9.md).

## MSI and Linux in-app updates (0.1.10 and later)

MSI, DEB and writable portable tar installations include authenticated background downloads and the existing restart/install action. MSI uses normal Windows Installer authorization; DEB uses desktop Polkit. Portable updates retain a managed previous app directory and refuse in-tree custom profiles rather than moving account data. macOS and Squirrel retain their existing mechanisms.

Pre-0.1.10 MSI/Linux installations need one bootstrap installation; their old binaries cannot acquire a missing updater remotely. The 0.1.9 manual-install limits above describe that older release, not the new updater. See [managed-update architecture and release requirements](docs/SYNDICATE_MANAGED_UPDATES.md). Release publication requires successful native acceptance and verified signed feeds; implementation alone is not delivery.

Verified publication and acceptance: [0.1.10 release runbook](docs/SYNDICATE_DESKTOP_0.1.10.md).
