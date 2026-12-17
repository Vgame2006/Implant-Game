# implant-game (static JS canvas game, no build)
Rules (token budget):
- Never read whole files/docs. `grep -n` first, then Read with offset/limit (<=80 lines). Never Read CHANGELOG.md, STORY_BIBLE.md unless task needs.
- Before editing fn: `grep -n "name" game/*.js` — fns are re-wrapped in variety/arena/juice/vfx/story2 (`const x0=fn; fn=function(){x0.apply(this,arguments)}`).
- Top-level const/let are global across scripts; dup name = script fails. grep before adding.
- Edit only (no rewrite, no re-read after). Reply: 1 line, what+where. No recaps.
- Check: `node tests/syntax.js`. Full `npm test` only on request, pipe `| tail -20`.
- New file: add to index.html script list (order matters) + `F` list in game/sw.js + bump cache (implant-vN). syntax.js enforces.
- After feature: add 2-4 lines to game/CHANGELOG.md (append at top via Edit). New trap -> docs/PROJECT_FACTS.md.
- Facts: docs/PROJECT_FACTS.md (read only if needed). Story: docs/STORY_IMPLEMENTATION.md. Ideas: docs/ROADMAP.md.
- Never open images (`docs/screenshots/`, `docs/banner.png`, `game/og.png`, `game/icon-*.png`): they are for humans (README, link previews) and cost tokens. `.claude/settings.json` blocks reading them; don't try to work around it. Regenerating them is a separate task only when asked.
- Don't read `.github/`, `node_modules/`, `package-lock.json`, `docs/README.md`, root `README.md` unless the task is about them.
i18n: ALL game text is in game/lang/ru.js (source) + lang/en.js; code has none. Code uses `Tr('file.N',arg0,..)` ({0},{1} in text); index.html uses `{{html.N}}`. Don't read lang/*.js or grep Cyrillic — only touch them to change/add text (grep `"key"` in lang/ru.js, edit ru AND en; new text = new key `file.N` max+1 in both). Missing en key falls back to ru. Never compare/save translated strings as data keys: use `nk(str)` (Russian canonical) e.g. S.trust[nk(name)]. New language: lang/xx.js + LANG_LIST in i18n.js + sw.js F. notify.rx1/rx2 = prefixes of notify msgs (must match start of the translated messages).
Map: i18n.js=Tr,nk,setLang; engine.js=core (mkE hitE killE hurt say burst loadZone); missions.js=missions,talkS,completeMission; levels.js=levels,endLevel; system.js=saveGame,menus; notify.js=notify; story.js/story2.js=dialogs (data); boss/arena=bosses; data.js=data; base.js=hub; walks.js=random rooms; ngplus/epilogue=endgame.
Globals: S save, O opts, zone(3 base,4 mission,5 room,6 arena), ML level, MI mission, en enemies, eb enemy bullets, pl player, st state.
Dialog: talkS(ln(['Who|text',...]),after).
