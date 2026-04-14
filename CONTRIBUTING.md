# Contributing

Thanks for helping shape Soroban Fork-Test.

## Setup

- Install Rust, Cargo, Node.js, and the Soroban target required by the
  workspace.
- Run `npm install` once at the repo root.
- Start the app with `npm run dev` and keep `cargo test` handy for Rust-side
  work.
- Prefer small, focused changes that are easy to review and easy to revert.

## Coding Expectations

- Keep the CLI and sandbox-forking behavior well named and well documented.
- Write tests for cloning, replay, and state-management edge cases before or
  alongside the fix.
- Preserve the scaffolded frontend behavior unless a change explicitly updates
  it.
- Match the existing TypeScript and Rust formatting conventions in the repo.

## Testing Expectations

- Run the relevant targeted tests before opening a pull request.
- For UI changes, run `npm run lint` and `npm run typecheck`.
- For Rust changes, run `cargo test` and any contract-specific checks that cover
  the changed path.
- Include reproduction steps in the PR description when a bug depends on a
  specific network state or cloned account set.

## Scoped Issue Categories

Use one issue category per task so contributors can self-select cleanly:

- `bug-report` for incorrect cloning, stale memory state, or contract replay
  regressions.
- `feature-proposal` for new CLI flags, commands, output formats, or workflow
  improvements.
- `maintenance-task` for refactors, dependency bumps, docs, and test hygiene.

When in doubt, choose the smallest category that captures the actual change.
