/* Copyright 2026 Syndicate contributors. SPDX-License-Identifier: AGPL-3.0-only */
import { describe, expect, it } from "vitest";
import { NotificationResumeGuard, RESUME_QUIET_MS } from "./NotificationResumeGuard";
describe("silent resume catch-up", () => {
    it("leaves ordinary delivery alone before any sleep", () => {
        expect(new NotificationResumeGuard().suppress(1, 2)).toBe(false);
    });
    it("mutes sleep, every custom sound and the immediate wake burst", () => {
        const g = new NotificationResumeGuard();
        g.power({ suspended: true, resumedAt: 0 }, 100);
        expect(g.suppress(110, 120)).toBe(true);
        g.power({ suspended: false, resumedAt: 200 }, 200);
        g.synced(false, false, 250);
        expect(g.suppress(300, 300)).toBe(true);
        expect(g.suppress(200 + RESUME_QUIET_MS + 1, 200 + RESUME_QUIET_MS + 1)).toBe(false);
    });
    it("waits for a slow catch-up beyond the grace window, not a fixed timer alone", () => {
        const g = new NotificationResumeGuard();
        g.power({ suspended: false, resumedAt: 100 }, 100);
        g.synced(true, false, 12000);
        expect(g.suppress(11999, 12000)).toBe(true);
        g.synced(false, true, 12500);
        expect(g.suppress(12499, 12500)).toBe(true);
        g.synced(false, false, 13000);
        expect(g.suppress(13001, 13002)).toBe(false);
        expect(g.suppress(12900, 14000)).toBe(true);
    });
    it("never replays an old event after delayed decryption", () => {
        const g = new NotificationResumeGuard();
        g.power({ suspended: false, resumedAt: 100 }, 100);
        g.synced(false, false, 200);
        expect(g.suppress(99, 20000)).toBe(true);
        expect(g.suppress(NaN, 20000)).toBe(true);
        expect(g.suppress(19999, 20000)).toBe(false);
    });
    it("restores the cutoff when a renderer subscribes after resume", () => {
        const g = new NotificationResumeGuard();
        g.power({ suspended: false, resumedAt: 100 }, 20000);
        expect(g.suppress(99, 20000)).toBe(true);
        expect(g.suppress(19999, 20000)).toBe(false);
    });
    it("handles repeated sleep and ignores stale snapshots", () => {
        const g = new NotificationResumeGuard();
        g.power({ suspended: false, resumedAt: 100 }, 100);
        g.power({ suspended: true, resumedAt: 100 }, 20000);
        expect(g.suppress(20001, 20002)).toBe(true);
        g.power({ suspended: false, resumedAt: 30000 }, 30000);
        g.power({ suspended: false, resumedAt: 100 }, 30001);
        expect(g.suppress(30001, 30002)).toBe(true);
    });
});
