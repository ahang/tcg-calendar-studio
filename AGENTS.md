# TCG Store Studio

## Interface and copy

For UI changes, read `.agents/skills/principle-experience-first/SKILL.md`. Keep the calendar and price editor easy to scan on narrow screens. Prefer concrete labels and visible feedback over decorative copy.

For user-facing text, read `.agents/skills/bro/SKILL.md` and `.agents/skills/unslop/SKILL.md`. Keep labels consistent with the TCGplayer CSV fields.

These three skills are from https://github.com/backnotprop/pstack. The MIT license is in `.agents/skills/PSTACK-LICENSE`.

## Verification

Check the changed page and its navigation. Calendar times are entered as CST (UTC−06:00); do not silently shift stored times. Keep CSV processing in the browser. Never commit seller inventory exports or credentials.
