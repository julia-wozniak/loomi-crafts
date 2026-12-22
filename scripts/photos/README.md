# Product scene photos (Gemini)

Real product photos go in as references, and new scenes in the site palette come out.

- `generate_scenes.py`: generates the shots from `shots.json` (`--dry-run`, `--only`, `--variants`, `--size`, `--upscale`, `--list-models`).
- `shots.json`: shared style block + one entry per site slot (refs = catalog handles or `local:` paths; studio photos used as refs live in `refs/`).
- `export.py review`: builds `.tmp/photos/review.html` (reference next to variants).
- `export.py export picks.json`: writes the chosen variants to `src/assets/scene-*.webp`.

Needs `GEMINI_API_KEY` in `.env`. Outputs live in `.tmp/photos/` (gitignored, regenerable).

## Lessons (2026-12)
- Model: `gemini-3-pro-image` (Nano Banana Pro). About $0.13 per image at 1K or 2K. Check the pricing page before big runs.
- Image models have **no free tier** (429 with `limit: 0`): billing must be enabled on the key's project.
- New billing accounts have a low **monthly spend cap**. A 429 saying "rate-limited to prevent exceeding its monthly spending cap" means: raise the cap in AI Studio and rerun the missing shots with `--only`.
- The default output is about 1K (928x1152 for 4:5). Use `--size 2K` (now the default) for site images.
- To keep a chosen frame and only enlarge it, use `--upscale <png> <aspect>`. A new generation never repeats the same frame.
- Fidelity is best with 1–3 references per shot plus a short description of each product in `ref_notes`. Avoid references with a coloured background bleeding into the scene, and say "candle only" when the reference shows the product on another item.
- Studio refs on lilac/blue backgrounds are fine: the style block's "no blue/lilac background" keeps the scenes warm.
