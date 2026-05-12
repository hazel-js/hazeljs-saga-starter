import type { TripBookingState } from "../types/trip-booking";

/**
 * Fake payment gateway. Demonstrates a hard failure after inventory is already held.
 */
export class PaymentService {
  private readonly charges = new Map<string, string>();

  async capture(state: TripBookingState): Promise<{ reference: string }> {
    if (state.simulatePaymentFailure) {
      throw new Error("PAYMENT_DECLINED: card issuer rejected charge");
    }
    const reference = `ch_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    const key = state.holdId ?? state.guestEmail;
    this.charges.set(key, reference);
    state.paymentReference = reference;
    return { reference };
  }

  async refund(state: TripBookingState): Promise<{ refunded: boolean }> {
    const key = state.holdId ?? state.guestEmail;
    this.charges.delete(key);
    state.paymentReference = undefined;
    return { refunded: true };
  }
}

export const paymentService = new PaymentService();
