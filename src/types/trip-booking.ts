/**
 * Mutable saga payload: each step may attach fields for later steps.
 * The orchestrator always passes the same object reference through the pipeline.
 */
export interface TripBookingState {
  guestEmail: string;
  hotelCode: string;
  checkIn: string;
  nights: number;
  /** When true, payment step throws (demo of compensation). */
  simulatePaymentFailure?: boolean;

  holdId?: string;
  paymentReference?: string;
  confirmationCode?: string;
}
