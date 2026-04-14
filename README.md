# Soroban Fork-Test

Soroban Fork-Test is a contribution-ready starter repo for building a local Rust
CLI that forks live Stellar mainnet state into a sandbox for accurate,
state-dependent contract testing.

The current codebase keeps the scaffolded frontend functional so contributors can
inspect contract flows, exercise sample clients, and iterate on the fork-test
workflow without losing the existing debug tools.

## Architecture

The repo is organized as a mixed frontend and Rust workspace:

- `src/` holds the Vite + React application, including the homepage, explorers,
  and contract UI.
- `contracts/` contains the Soroban examples that feed the workspace and tests.
- `packages/` contains generated TypeScript clients used by the frontend.
- `target/` stores build artifacts and compiled WASM outputs.
- `.github/ISSUE_TEMPLATE/` defines the issue intake flow for contributors.

The intended product shape is a local CLI plus supporting docs and tests. Until
that lands, the scaffold remains a safe place to validate UI and contract
interactions.

## Getting Started

1. Install the usual Soroban toolchain:

```bash
rustup toolchain install stable
rustup target add wasm32v1-none
npm install
```

2. Start the workspace:

```bash
npm run dev
```

3. Use the built-in explorers to inspect sample contracts, and keep the Rust
   contract workspace in sync with any state-cloning or test harness changes.

4. When you add fork-test behavior, prefer a test-first loop:

```bash
cargo test
npm run lint
npm run typecheck
```

## Roadmap

- CLI commands for cloning mainnet state into a local sandbox.
- Memory-state management improvements for larger or repeated forks.
- Regression tests for cloning edge cases and network replay failures.
- Documentation for setup, usage, and contributor workflows.
- Optional frontend helpers for debugging forked state and contract behavior.

## Wave Issue Strategy

Use Wave issues to keep work small, reviewable, and easy to route:

- `bug-report` for broken cloning, invalid state replay, or unexpected CLI
  failures.
- `feature-proposal` for new CLI commands, flags, output formats, or developer
  workflow improvements.
- `maintenance-task` for refactors, dependency updates, documentation fixes, and
  test coverage improvements.

Keep issue titles specific, describe the observable behavior first, and include
the exact state or network context when the problem depends on cloned mainnet
data.
