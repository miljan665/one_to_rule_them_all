# One to rule them all! – WoW Forever

Static fan guide. Extract the archive and upload the contents to a GitHub repository; enable GitHub Pages from the main branch / root. No build system, installation script, credentials or backend required. Open index.html for a local preview if your browser permits local files.

## Content and maintenance

- `data.js`: class, race, specialization, raid and profession definitions.
- `app.js`, `style.css`: original interface and interactions.
- `gear.js`, `gear-library.js`: dungeon sets and 28 pre-raid equipment configurations with named slot targets, available acquisition details and an owned-item checklist.
- `expanded.js`, `handbook.js`, `deep-guides.js`, `research-library.js`: progression, rotations, raid mechanics, currencies, quests, reputation and farming.
- `profession-library.js`, `research-library.js`: skill routes for 12 professions. Some material counts and later-stage routes require confirmation.
- `read-only-talents.js`: external class-specific Forever talent calculator as the agreed fallback. No local talent installer or editable planner.
- Resources contains the original research links. Game imagery belongs to Blizzard Entertainment. Remote icon failures are hidden; text remains available.

## Coverage and limitations

The pre-raid lists include 28 configurations x 17 slots (including unused slots); not every item acquisition, stat, alternative or icon is documented. Full raid BiS sets are not present. Detailed mechanics cover Onyxia, the first five Barrow Deeps encounters and the first eight Hyjal encounters; later encounters lack verified tactics. The profession routes cover all twelve professions, but not every recipe, alternate path or reagent total. Talent trees are external. This is not a fully exhaustive encyclopedia. Some traditional rotation advice and preliminary profession routes are explicitly marked for verification. External source and image availability may change.

## Validation

All JavaScript files passed Node syntax checks. Headless Chromium loaded the actual HTML, CSS and JS contents via injection because local and loopback URL navigation were blocked by environment policy. Tested character selection, 448 faction/class/spec/tab renders, 36 profession views, presence of equipment and talent fallback controls, and a 390px gear layout (no horizontal document overflow). No JavaScript page errors during those checks. External requests were blocked during testing, so external icons and calculator navigation were not verified in the browser. GitHub deployment itself was not tested.

## Combat and character sheet enhancements

- `combat-library.js`: six combat chapters per configuration (28 total), including preparations, openers, sustained combat, multi-target/group healing, cooldowns and stat priorities. Nine configurations include newly checked Forever-specific rotation details; the other 19 are practical starting guidance, not fully verified optimal rotations. Exact stat weights are not asserted; Affliction's total spell-hit target is sourced from Method.
- `enhancements.js`: interactive 17-slot pre-raid character sheet with synchronized owned-item state, role-specific raid supplies and a suggested shopping list, profession recipe and farming resource links, and additional progression/farming planning. Item art is represented by equipment-category icons rather than exact item icons. Barrow Deeps uses `ability_racial_bearform` (removed the old Shadow Bolt override).
- The Resources tab includes Method class guides, Wowhead Forever consumable stacking, RaidDex consumables and the profession databases. Recipes and Farming also expose requested external links directly. The talent calculator remains external.

## Interface refinements

`guide-links.js` provides compact specialization guide buttons, stat summaries, practice guidance, a pre-raid upgrade roadmap and farming resources. The uploaded Skyborne portrait is bundled in `assets/skyborne.webp` and used for both factions. Discipline Priest uses the class guide directory because Method has no linked Discipline guide in its index. The existing detailed rotation notes remain in `combat-library.js` for future editing.

## Equipment screens
The BiS tab includes two 17-slot progression loadouts, using the eight Tier 0 or Tier 0.5 dungeon pieces and shared non-set pre-raid targets. The original published BiS checklist is retained. Tier pieces have independent acquisition tracking.

## Profession selector fix
Profession buttons now safely escape their click-handler attributes. The class pairing is informational only. Browser regression tests click every standard profession in all three modes.
