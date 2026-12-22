# sahih.codes

Portfolio of Youssef Sahih, in French (`/fr`, default) and English (`/en`).

The page runs the work instead of describing it:

| On the page | What runs | Where |
| --- | --- | --- |
| Maze in the header | [cub3D](https://github.com/ysahih/cub3D), C, compiled to WebAssembly | `wasm/cub3d_host.c`, `app/components/Maze.tsx` |
| Shell line | Lexer and syntax analyser of [Sash](https://github.com/ysahih/Sash), C, compiled to WebAssembly | `wasm/sash_host.c`, `app/components/ShellLexer.tsx` |
| Citation check | TypeScript port of [Sentinel](https://github.com/ysahih/Sentinel)'s `citations.py` | `app/lib/citations.ts` |
| Approval workflow | W2 of [Sentinel's n8n integration](https://github.com/ysahih/Sentinel/tree/main/integrations/n8n), executed from the committed file by a small runtime | `app/lib/workflow.ts`, `public/workflows/w2.json` |
| Webhook race | Model of the race handled by [billing-service](https://github.com/ysahih/billing-service) | `app/lib/race.ts` |
| Self-test | 26 checks on the code above, run in the visitor's browser | `app/lib/checks.ts` |

## Commands

```bash
npm install
npm run dev         # http://localhost:3000
npm run typecheck && npm run lint
npx playwright install chromium && npm test
npm run wasm        # rebuild public/wasm from the C repositories (needs git and zig)
```

The `.wasm` files are committed, so a normal build does not need zig.

### How the C runs unmodified

`wasm/shim/MLX42` declares the few MLX42 functions cub3D calls, and `cub3d_host.c` implements them on a pixel buffer. The map is served through a small `open`/`read`. `mlx_loop` must never return, because the game's state lives on the stack of `main`; here it calls a JavaScript function that throws, which leaves that stack in place, and each animation frame then calls the registered hooks. The only edit to the source is the absolute path of the MLX42 include.

## Editing

- Text: `app/i18n/dictionaries/en.ts` and `fr.ts` (TypeScript checks that both have the same shape).
- Links, stacks, contact details, CV paths: `app/data/links.ts`.
- CVs: `public/cv.pdf` (French) and `public/resume.pdf` (English).
- Maze map: `MAP` in `app/lib/wasm.ts`. Colours: `LOOKS` in `app/components/Maze.tsx` and the variables at the top of `app/globals.css`.

## Contact form

Set `RESEND_API_KEY` at build time to show the form (see `.env.example`). Without it, only the email and phone links appear.

The Archivo typeface is under the SIL Open Font License (`app/fonts/OFL.txt`).
