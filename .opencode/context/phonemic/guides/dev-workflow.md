# Development Workflow

1. `pnpm run dev` for Reagent UI.
2. Run `clojure -M:dev -m phonemic.smoke` after domain changes.
3. Implement connection adapter by transport.
4. Validate PipeWire routing on Linux.
5. Build release bundle with `pnpm run release`.
