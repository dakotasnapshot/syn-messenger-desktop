/* Copyright 2026 Syndicate contributors. SPDX-License-Identifier: AGPL-3.0-only */
import { afterEach, describe, expect, it, vi } from "vitest";
import { NotificationPowerState } from "./notification-power";
afterEach(() => vi.useRealTimers());
describe("native notification power state", () => {
    it("remembers resume across renderer reloads without needing a room schedule", () => {
        vi.useFakeTimers();
        vi.setSystemTime(123456);
        const p = new NotificationPowerState();
        expect(p.snapshot()).toEqual({ suspended: false, resumedAt: 0 });
        p.suspend();
        expect(p.snapshot().suspended).toBe(true);
        p.resume();
        expect(p.snapshot()).toEqual({ suspended: false, resumedAt: 123456 });
        const copy = p.snapshot();
        copy.suspended = true;
        expect(p.snapshot().suspended).toBe(false);
    });
});
