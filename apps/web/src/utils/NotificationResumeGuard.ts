/* Copyright 2026 Syndicate contributors. SPDX-License-Identifier: AGPL-3.0-only */
export interface NotificationPowerState {
    suspended: boolean;
    resumedAt: number;
}
export const RESUME_QUIET_MS = 10_000;
/** Drop catch-up alerts, not messages or unread counts. Never replay them later. */
export class NotificationResumeGuard {
    private suspended = false;
    private resumedAt = 0;
    private quietUntil = 0;
    private cutoff = 0;
    private catchingUp = false;
    public power(state: NotificationPowerState, now = Date.now()): void {
        if (!Number.isFinite(state.resumedAt) || state.resumedAt < this.resumedAt) return;
        this.suspended = state.suspended;
        if (state.resumedAt > this.resumedAt) {
            this.resumedAt = state.resumedAt;
            this.cutoff = Math.max(this.cutoff, state.resumedAt);
            this.quietUntil = state.resumedAt + RESUME_QUIET_MS;
            this.catchingUp = now < this.quietUntil;
        }
    }
    public synced(catchingUp: boolean, fromCache = false, now = Date.now()): void {
        if (fromCache || !this.catchingUp) return;
        if (!catchingUp) {
            this.cutoff = Math.max(this.cutoff, now);
            this.catchingUp = false;
        }
    }
    public suppress(eventTimestamp: number, now = Date.now()): boolean {
        return (
            this.suspended ||
            now < this.quietUntil ||
            this.catchingUp ||
            (this.cutoff > 0 && (!Number.isFinite(eventTimestamp) || eventTimestamp <= this.cutoff))
        );
    }
}
