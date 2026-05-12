import { Body, Controller, Get, Post } from "@hazeljs/core";
import { SagaOrchestrator, SagaStatus } from "@hazeljs/saga";
import type { TripBookingState } from "./types/trip-booking";
import { confirmationLog } from "./services/notification.service";

@Controller("/bookings")
export class BookingController {
  @Post()
  async createBooking(@Body() body: Partial<TripBookingState>) {
    const state: TripBookingState = {
      guestEmail: body.guestEmail ?? "guest@example.com",
      hotelCode: body.hotelCode ?? "SEA-001",
      checkIn: body.checkIn ?? new Date().toISOString().slice(0, 10),
      nights: body.nights ?? 2,
      simulatePaymentFailure: body.simulatePaymentFailure === true,
    };

    const orchestrator = SagaOrchestrator.getInstance();
    const context = await orchestrator.start("trip-booking", state);

    return {
      sagaId: context.id,
      status: context.status,
      completed: context.status === SagaStatus.COMPLETED,
      data: context.data,
      steps: context.steps.map((s) => ({
        step: s.stepName,
        status: s.status,
        result: s.result,
        error: s.error instanceof Error ? s.error.message : s.error,
      })),
      failureReason:
        context.error instanceof Error ? context.error.message : context.error,
    };
  }

  @Get("/audit-log")
  getAuditLog() {
    return { notifications: [...confirmationLog] };
  }
}
