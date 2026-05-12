import { HazelModule } from "@hazeljs/core";
import { BookingController } from "./booking.controller";
import { HealthController } from "./health.controller";

/** Side effect: registers `trip-booking` with SagaOrchestrator. */
import "./sagas/trip-booking.saga";

@HazelModule({
  controllers: [HealthController, BookingController],
})
export class AppModule {}
