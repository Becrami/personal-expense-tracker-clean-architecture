
# Personal Expense Tracker

## Project Description

Personal expense management system developed using Clean Architecture and TypeScript.

## Author

Becket Ramiro Menchaca Velásquez

## Technologies

- Node.js 22
- TypeScript
- Vitest
- Prettier
- ESLint

## Architecture

The project follows Clean Architecture principles:

- Domain: business entities and rules.
- Application: use cases.
- Adapters: communication interfaces.
- Infrastructure: repositories and storage.

## Implemented Features

- Register personal expenses.
- Define and modify monthly budgets.
- List expenses by month and category.
- Generate monthly summaries.
- Calculate budget alerts.
- Validate expense amounts and dates.

## Budget Rules

- Maximum expense per transaction: 600 Bs.
- Alert threshold: 70%.
- Status: OK, NEAR LIMIT, EXCEEDED or NO BUDGET.

## Installation

```bash
npm install
```

## Run the application

```bash
npx tsx src/main.ts
```

## Run tests

```bash
npm test
```

## Format code

```bash
npm run format
```

## Current Progress

The project includes in-memory repositories and 12 automated tests.

Persistent database storage, REST API and CI pipeline are pending.
