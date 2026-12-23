# Automated Testing

## Testing Stack

- Vitest
- Supertest
- MongoDB Memory Server

## Running Tests

cd Backend
npm install
npm test

## Test Coverage

| Test Case | Result |
|---|---|
| Valid enquiry creation | PASS |
| Invalid email rejection | PASS |
| Invalid phone rejection | PASS |
| Missing required fields | PASS |
| Invalid budget rejection | PASS |
| Duplicate email within 24 hours | PASS |
| Duplicate phone within 24 hours | PASS |
| Duplicate outside 24-hour window | PASS |
| Honeypot spam protection | PASS |
| Sixth submission from the same IP | PASS |

## Test Results

- Test files: 1 passed
- Total tests: 10
- Passed: 10
- Failed: 0
- Pass rate: 100%

## Testing Strategy

Integration tests exercise the Express API using
Supertest and an isolated temporary MongoDB instance.

The database and rate limiter are reset between tests
to ensure independent and reproducible results.

The tests do not access the production database.

## Known Limitations

Concurrent duplicate submissions, webhook delivery
and cron summary functionality are not covered by
this automated test suite.