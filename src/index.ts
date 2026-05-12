import { HazelApp } from "@hazeljs/core";
import { AppModule } from "./app.module";

async function bootstrap(): Promise<void> {
  const port = parseInt(process.env.PORT ?? "3040", 10);
  const app = new HazelApp(AppModule);

  app.enableCors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  });

  await app.listen(port);

  console.log(`HazelJS saga starter listening on http://localhost:${port}`);
  console.log(`  POST http://localhost:${port}/bookings`);
  console.log(`  GET  http://localhost:${port}/health`);
  console.log(`  GET  http://localhost:${port}/bookings/audit-log`);
}

bootstrap().catch((err) => {
  console.error(err);
  process.exit(1);
});
