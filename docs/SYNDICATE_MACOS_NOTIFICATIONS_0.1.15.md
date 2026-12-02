# macOS notification candidate 0.1.15

Status: local candidate, not published. Existing stable release remains 0.1.14.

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
