import { Saga, SagaStep } from "@hazeljs/saga";
import type { TripBookingState } from "../types/trip-booking";
import { hotelService } from "../services/hotel.service";
import { paymentService } from "../services/payment.service";
import { notificationService } from "../services/notification.service";

/**
 * Orchestrated trip booking: hold room → charge → confirm.
 * On payment failure, refund (no-op if no charge) then release hold.
 */
@Saga({ name: "trip-booking" })
export class TripBookingSaga {
  @SagaStep({ order: 1, compensate: "releaseRoomHold" })
  async holdRoom(state: TripBookingState): Promise<{ holdId: string }> {
    return hotelService.createHold(state);
  }

  async releaseRoomHold(
    state: TripBookingState,
  ): Promise<{ released: boolean }> {
    return hotelService.releaseHold(state);
  }

  @SagaStep({ order: 2, compensate: "refundGuest" })
  async chargeGuest(state: TripBookingState): Promise<{ reference: string }> {
    return paymentService.capture(state);
  }

  async refundGuest(state: TripBookingState): Promise<{ refunded: boolean }> {
    return paymentService.refund(state);
  }

  @SagaStep({ order: 3 })
  async sendConfirmation(
    state: TripBookingState,
  ): Promise<{ confirmationCode: string }> {
    state.confirmationCode = `BK-${Date.now().toString(36).toUpperCase()}`;
    await notificationService.sendConfirmation(state);
    return { confirmationCode: state.confirmationCode };
  }
}
