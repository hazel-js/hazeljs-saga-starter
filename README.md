# hazeljs-saga-starter

A small, production-shaped example of the **orchestration** style saga from [`@hazeljs/saga`](https://www.npmjs.com/package/@hazeljs/saga): book a hotel room, charge payment, send confirmation—with **automatic compensation** if payment fails.

## Prerequisites

- Node.js 20+

## Setup

```bash
npm install
```

## Run

```bash
npm run dev
```

Server default: `http://localhost:3040` (override with `PORT`).

## Try it

**Happy path**

```bash
curl -s -X POST http://localhost:3040/bookings \
  -H 'Content-Type: application/json' \
  -d '{"guestEmail":"alex@example.com","hotelCode":"NYC-42","checkIn":"2026-06-01","nights":3}'
```

**Failure + compensation** (payment step throws; room hold is released)

```bash
curl -s -X POST http://localhost:3040/bookings \
  -H 'Content-Type: application/json' \
  -d '{"guestEmail":"alex@example.com","hotelCode":"NYC-42","simulatePaymentFailure":true}'
```

**Notification audit log**

```bash
curl -s http://localhost:3040/bookings/audit-log
```

## Project layout

| Path                             | Purpose                                             |
| -------------------------------- | --------------------------------------------------- |
| `src/sagas/trip-booking.saga.ts` | `@Saga` / `@SagaStep` definition + compensate hooks |
| `src/services/*`                 | Fake hotel, payment, and notification adapters      |
| `src/booking.controller.ts`      | HTTP trigger + JSON response with saga status       |
| `BLOG.md`                        | Long-form write-up of the pattern and this code     |

## Local monorepo development

If you are hacking on HazelJS itself, you can point dependencies at local packages:

```json
"@hazeljs/core": "file:../hazeljs/packages/core",
"@hazeljs/saga": "file:../hazeljs/packages/saga"
```

Then `npm install` again from this folder.

## License

Apache-2.0 (same family as HazelJS).
