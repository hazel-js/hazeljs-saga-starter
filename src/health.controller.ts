import { Controller, Get } from "@hazeljs/core";

@Controller("/health")
export class HealthController {
  @Get()
  health() {
    return { ok: true, service: "hazeljs-saga-starter" };
  }
}
