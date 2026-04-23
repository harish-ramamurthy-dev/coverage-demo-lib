# coverage-demo-lib

A small TypeScript utility library used as a fixture for demonstrating automated
test-coverage improvement pipelines.

The source contains pure, deterministic utilities across three modules:

- `strings` — `slugify`, `truncate`, `titleCase`, `countOccurrences`
- `arrays` — `chunk`, `unique`, `groupBy`, `partition`, `zip`
- `numbers` — `clamp`, `roundTo`, `mean`, `isWithin`

Only `slugify` has partial test coverage in the baseline commit. Everything else
is intentionally untested so an automated agent can write meaningful tests
against it.

## Usage

```bash
npm install
npm test                # run tests
npm run test:coverage   # emits coverage/lcov.info
```

Coverage is configured to emit LCOV (`coverage/lcov.info`), which is the format
consumed by the coverage-improvement pipeline.
