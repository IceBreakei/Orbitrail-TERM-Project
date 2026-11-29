# Shop upgrade audit - Alpha 1.1.0

Purchased ranks now drive gameplay. Developer content access does not grant free shop ranks. Refunding a rank removes its effect. Explicit admin test casts/spawns remain a test bypass.

Plana starts at 10% Crit. Crit Up adds 2 percentage points per rank: 12%, 14%, 16%, 18%, 20%, before other modifiers. Actual critical rolls and the shared stat menu use the same value.

| Upgrade | Gameplay connection |
| --- | --- |
| Unlock EX Skills | Blocks normal EX drawing until purchased. |
| Growth | Purchased rank feeds the existing documented main-weapon/EX Growth formula. |
| Reroll | Purchased uses per run, maximum 10. |
| Eliminate | Purchased uses per run, maximum 10. |
| Hold | Purchased uses per run, maximum 5. |
| Tuning | Gates random drops, menu access and equipped effects. |
| Customize | Gates armoury disable actions. |
| Supports | Gates preparation selection and activation. |
| Momo Chats | Pending notification/permanent-boost system; Buy disabled, existing ranks refundable. |
| Enchantments | Pending enchantment list/system; Buy disabled, existing ranks refundable. |
| Student Council | Pending accomplishment/bonus definitions; Buy disabled, existing ranks refundable. |
| Max HP Up | +4% base Max HP/rank, maximum 10 ranks; rounded integer HP, no full heal. |
| ATK Up | +6% ATK/rank, maximum 10; damage and stat display. |
| SPD Up | +6% SPD/rank, maximum 10; movement and stat display. |
| Crit Up | +2 percentage points/rank, maximum 5; real rolls and display. |
| Pick Up Range | +10% base pickup range/rank, maximum 10. |
| Haste Up | +4% Haste/rank, maximum 5; existing attack floors/Haste immunity preserved. |
| Regeneration | 1 HP/rank every 5 active seconds, maximum 5; no resurrection. |
| Defense Up | 3% reduction/rank, maximum 5; multiplicative with other reductions. |
| EX Skill Cooldown Reduction | 3% reduction/rank, maximum 5; successful EX cooldowns. |
| Skill Up | +4% Skill damage/rank, maximum 10; shared skill damage modifier. |
| EXP Gain Up | +4% EXP/rank, maximum 5; actual awards. |
| Food Drops Up | Pending healing-food pool/drop rate; Buy disabled, existing ranks refundable. |
| Credit Gain Up | +20% Credits/rank, maximum 10; collected Credits and existing File formula. Refunds/purchases are not earnings. |
| Enhancement Rate Up | +3 percentage points/rank, maximum 5; Crafter success calculation. |
| Customer Service | +1 mob per normal arrival/rank, maximum 5; respects placement/crowd caps. Authored event counts remain intact. |
| Weapon Limit | Additional slots 5 down to 0; starter retained; level-up/File acquisition. |
| Item Limit | Slots 6 down to 0; level-up/File acquisition. |
| Synnergy Ban | Blocks Golden Crafter and Super Synnergy fusion choices. |
| Supers Ban | Super File rolls fall back to normal. Crafter awakening is not a drop. |
| Hardcore | HP/Max HP fixed at 1; regeneration disabled; Hardcore scoring. |
| Refund All | Returns catalog costs and removes purchased ranks/effects. |

## Validation

- `shop-effects.test.cjs`: reference increments/caps at every rank, reconciliation, refunds, limits/bans and feature gates.
- `shop-gameplay-integration.test.cjs`: real combat vs Crit display, ATK, Skill Up, incoming damage, EXP, Growth and collected Credits.
- `progress-runtime.test.cjs`: immediate purchase/refund persistence and Crit 10 -> 12 -> 10.
- `shop-upgrades-menu.test.cjs`: increasing costs, caps, refund/refund-all, insufficient funds, pending purchase rejection.
- `skill-casting.test.cjs`: actual reduced cooldown timer.
- Existing File, Golden Crafter, support and level-action tests exercise the corresponding consumers.
- Release check asserts the runtime header version matches the release manifest.

These are automated checks, not exhaustive browser playtesting. The four pending systems above need their missing content/definitions before their upgrades can function.

Final automated run: 175 test files passed with zero failures. Both runtime module graphs link, and 3648 release asset references validate.
