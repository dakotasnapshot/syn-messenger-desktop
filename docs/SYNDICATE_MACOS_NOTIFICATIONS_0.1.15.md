# macOS notification candidate 0.1.15

Status: verified private test candidate, not publicly published. Existing stable release remains 0.1.14.

## Changes

- Honor the ordinary current Matrix room mute at every notification entry point, including direct popup/audio calls. Recalculate cached event push actions when evaluating delivery. Reproduced failures on the prior Notifier: a stale notify action could leak a banner/audio after a mute; cached suppressed actions were not recalculated after unmute. No independent schedule mute layer or server changes.
- Subscribe to native Electron suspend/resume independently of whether any room has a schedule. Save the latest native power state so a reloaded renderer can recover the resume cutoff.
- Suppress banners, attention, custom notification handling and sounds during sleep, the first ten seconds after resume and the first noncached sync catch-up. Messages through that completed sync remain silent even when decrypted later. New messages resume normal behavior once catch-up and the grace period finish. No replay queue.
- Stop existing notification audio and invalidate sounds awaiting fetch/decode/AudioContext resume. Recheck the current mute just before starting async sound playback. Other media/call audio is not stopped.
- No message deletion, read-receipt generation, unread-count suppression, profile migration, crypto changes or account/push-rule changes for wake suppression. The existing scheduler still owns the same standard shared room mute.

## Validation

115 focused checks passed: 99 renderer Notifier/schedule regressions and 16 native clock/power, resume guard and background-audio checks. Renderer and native TypeScript checks passed. Both new shared-mute regression checks fail against the prior Notifier and pass with the patch. Synthetic fixtures only; the exact reported room/time is not yet confirmed. Physical sleep/wake and actual macOS banner/audio acceptance are not established by these tests.

## Delivery and rollback

Keep native bundle/profile/keyring identity and pinned update keys unchanged. This candidate is macOS-only; no web, Windows, Linux, iOS/Watch, Android or Loader deployment. Do not change public stable discovery or overwrite 0.1.14 artifacts until candidate packaging/signing/native acceptance gates pass and publication is authorized. A feed rollback cannot downgrade an already-installed app; use a forward correction. Never reset a real user profile.

## Packaged acceptance completed

The universal candidate was built from source `6a46bf4e62b095f8a5bb9dcc2ec90169a1b31cf3`. Actual packaged UI/SDK schedule cutoffs, ordinary room controls, manual overrides, compiled renderer catch-up suppression and fresh post-sync delivery passed. The exact packaged IPC/preload also passed a separate Electron power-event harness with late-subscriber recovery, unsubscribe and other-window denial. Production security fuses remain unchanged; do not enable a main-process debugger merely to run acceptance. A saved synthetic account and room survived full app relaunch without another login.

App and DMG are Developer ID signed, Apple Accepted, stapled/validated and Gatekeeper verified. Mounted-image executable and both ASAR hashes match the source app. Fifteen Mach-O binaries passed minimum-OS and absolute-dependency inspection; macOS12.0 is the actual maximum dependency minimum, with no unexpected Homebrew/workspace runtime dependencies. DMG SHA256: `471f3c21f85e45f6325c89e14fbd0b339ac87b95f482b4e2abed9491294ca463`.

The verified installer was delivered through an existing private LAN share, with remote whole-file SHA256/readability checks. Internal delivery and operations evidence is retained outside the public app source. Public stable discovery was read back unchanged at0.1.14. Personal-account migration, physical Mac sleep/wake/OS sound output and the specific reported room/time remain unverified; request those checks from the tester before a public rollout. Do not overwrite this installed candidate with changed same-version bytes.
