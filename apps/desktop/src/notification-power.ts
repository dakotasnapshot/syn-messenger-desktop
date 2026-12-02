/* Copyright 2026 Syndicate contributors. SPDX-License-Identifier: AGPL-3.0-only */
export class NotificationPowerState {
    private state = { suspended: false, resumedAt: 0 };
    public snapshot(): { suspended: boolean; resumedAt: number } {
        return { ...this.state };
    }
    public suspend(): void {
        this.state.suspended = true;
    }
    public resume(): void {
        this.state = { suspended: false, resumedAt: Date.now() };
    }
}
export const notificationPower = new NotificationPowerState();
