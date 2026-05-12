import type { TripBookingState } from "../types/trip-booking";

/**
 * Fake property-management API. In production this would call a real PMS or channel manager.
 */
export class HotelService {
  private readonly activeHolds = new Map<string, TripBookingState>();

  async createHold(state: TripBookingState): Promise<{ holdId: string }> {
    const holdId = `hold_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    this.activeHolds.set(holdId, { ...state, holdId });
    state.holdId = holdId;
    return { holdId };
  }

  async releaseHold(state: TripBookingState): Promise<{ released: boolean }> {
    if (state.holdId) {
      this.activeHolds.delete(state.holdId);
    }
    return { released: true };
  }
}

export const hotelService = new HotelService();
