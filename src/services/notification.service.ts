import type { TripBookingState } from "../types/trip-booking";

/** In-memory audit of outbound notifications for the demo. */
export const confirmationLog: string[] = [];

export class NotificationService {
  async sendConfirmation(state: TripBookingState): Promise<{ sent: boolean }> {
    const line = `[CONFIRM] ${state.guestEmail} @ ${state.hotelCode} code=${state.confirmationCode}`;
    confirmationLog.push(line);
    return { sent: true };
  }

  async notifyCompensatedBooking(state: TripBookingState): Promise<void> {
    const line = `[ABORT-NOTIFY] hold released for ${state.guestEmail} (${state.hotelCode})`;
    confirmationLog.push(line);
  }
}

export const notificationService = new NotificationService();
