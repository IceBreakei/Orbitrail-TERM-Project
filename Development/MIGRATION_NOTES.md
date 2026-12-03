# Project integration sizing contract

Do not migrate gameplay into project.html until the user approves it.

## Characters

Use scene-metrics.js in both the development preview and the eventual project renderer:

- Normal player/NPC sprite area: 89.6 CSS/world pixels.
- Boss sprite area: 268.8 CSS/world pixels.
- Shared sprite display padding: 5.6 pixels.

These values approximate the apparent size of the former 130/260-pixel actors after the old 1280-pixel canvas was displayed at roughly 1108 pixels wide. Actual visible artwork size still depends on each sheet's referenceSize and transparent padding. Preserve those per-sheet settings and source crops. Do not multiply character size by browser width, fullscreen size, or map zoom.

viewport.js sets canvas dimensions to its displayed CSS dimensions. This makes one world unit equal one displayed pixel; larger views reveal more world. Reuse it in the project screen. Keep the CSS canvas dimensions explicitly controlled by the viewport/container. If high-DPI rendering is added later, apply devicePixelRatio to the backing buffer/context only; keep world and collision coordinates in CSS pixels.

## Maps

- Playarea 1: scale background to viewport height; horizontal scroll only.
- Playarea 2: scale background to viewport width; vertical scroll only.
- Playarea 3: retain fixed world tile dimensions, overlap, seed, and source collision scale. Larger viewports display more tiles without enlarging them.
- Playarea 4: retain islandScale and finite image world dimensions. Larger viewports reveal more of the island; do not automatically fit/stretch the island to fullscreen.

Player/NPC rendering, collision footprints, placement bounds, tower occlusion, and arrow positioning use the same shared character size defaults. NPCs cloned from player sheets still use NPC movement speeds. Keep this distinction when implementing the future player character picker.

## Agreed game viewport reference
Use a centered 1280x720 game area on the user's 1920x1080 display, matching the supplied screenshot. Keep fixed character sizes; do not stretch the view to fill 1920x1080. The Development Preview Game Area button demonstrates this layout with a dark surround. Fit smaller browser windows at 16:9 while keeping one world pixel equal to one CSS pixel. Project migration still requires the user's instruction.

Development settings use dev-session.js/sessionStorage. Live Server reload signals (and Vite full-reload messages) preserve admin form values, character selection, supported toggles and panel expansion. Manual refresh/new navigation clears saved settings; gameplay state is not restored. Restore runs after gameplay tools initialize in both movement previews.

Boss movement policy: all four boss types ignore props, shorelines and strip boundaries, including selected admin boss avatars. NPC placement checks and spawn clamps also exempt bosses. Knockback placement permits bosses outside conventional play areas. Explicit boss:false miniboss overrides retain normal classification.

Tuning Parts menu now follows the supplied attachment-screen reference: shared Pause/Crafter character-stat panel on the left; starting weapon linked to three equipped slots; Found box on the left of the diagram; Finish on the right; cyan-bordered selection description and three actions below. All labels use the existing bitmap font, descriptions highlight numeric stats, and part icons retain levels. Remove puts an equipped part in Found, allowing later swap/strengthening/selling or dropping with Finish. Selling applies to the currently inspected part. Menu remains within the game surface, pausing game simulation only.

All prior gameplay references to the temporary name Mod now mean Tuning Parts. No separate Mod system should be migrated or implemented. Existing eligibility,three-slot limit,level1-3,run exclusions and starting-weapon-only effects apply. Yuuka reward already uses Tuning Parts.

Explosive Tuning added to catalog/admin spawn options. Runtime tuning-explosions.js integrates normal umbrella swings and EX projectile,one proc per attack object,small artillery splash,normal on-hit notifications and EX knockback inheritance. weapon-progression/combat-stats accept Growth exclusion for secondary damage without dropping enhancements. Both previews update/draw/clear effect pool.

Frozen status: frozen-status.js uses sprites/icons/effects/frozen.png at55% opacity over enemy hurtbox/body. frozenRemaining is gameplay-seconds only; enemy-control blocks AI, displacement and attack/contact updates until thawing. Incoming damage still uses the normal damage pipeline. Frozen bosses also hold their existing projectiles/area effects so these cannot damage the player while frozen. Admin / Status effects > Freeze onscreen enemies (3 seconds) targets all living enemies whose sprite hurtboxes intersect the viewport, including bosses. Both movement previews load the asset and expose the control. Frozen GIF frame clocks pause. Configuration: frozenSettings in frozen-status.js.

Stun graphic added:stunned-status.js loads sprites/icons/effects/stunned.png and draws aspect-correct stars centered above enemy heads while stunRemaining>0. Existing Neutralization1s stun automatically shows graphic. Admin/Status effects now includes Stun onscreen enemies(3seconds),matchingfreeze test duration. Both previews preloadasset andNPC renderingdrawsstatus.

Stun graphic switched to stunned.gif.48decodeddisplayframes in generated/stunned preserve307x159 dimensions,50ms/frame and2.4s loop. stunned-status uses gif-animation.js frame selection driven by enemy.stunVisualElapsed;enemy-control advances this onlyduringactivegameplay/stun. Above-head placement retained,sourceGIFunchanged.

Duel Trigger Tuning:weight1,Colorful Penlights.png,+1/+2projectiles,maxLV2,sell50/100Credits. Only a ranged starting weapon whose attackType is 'Multishot' qualifies. No existing starter is tagged Multishot,so it has no current firing effect. Future firing implementation must use startingWeaponProjectileCount(player,weaponId,basePrimaryCount),which totalWeaponDamage also uses to split flat enhancement/Growth bonuses consistently. Explicit ranged:false disqualifies a weapon. Per-part maxLevel now governs strengthening/equip validation andadminspawn clamping;otherparts retainLV3 cap.

Scope exception per user: Reverse Tuning and RGB Tuning now apply to every applicable equipped player weapon,including Supernova,Luminous Nova,The Princess and the Key and their EXs,besides umbrella. Other Tuning Parts remain starting-weapon-only. Reverse LV1/3 addsPI at weapon aim/firing boundaries,LV2normal;tracking callbacks are adjusted exactly once. RGB marks player plasma bullets for a seven-color tail and replaces eligible beam glow layers with rainbow gradients;enemy projectiles retain normal colors. Both princess-key implementations updated. RGB remains cosmetic at every level.

RGB bullet visibility correction:sharedplasmarecolor nowaffectshead andbloom aswellasrainbowwake,withage/shotphasecolorvariation.ExistingplayerbulletsupdateRGBstateondraw;enemybulletsremainunchanged.RegressionexercisesactualCanvasgradientcolors,notonlymetadata.

Reverse Tuning replacement:icon Event 27 - Peroro Plush.png. LV1/LV3(MAX) vertically invert only the controlled wielder's sprite around its own visual center;LV2normal. All weapon/EX firing directions are normal again. This supersedes the earlier reverse-aim behavior and all-weapon reversal exception. Weight3 andLV3cap retained. No physics,hitboxes,stats,HUD or weapon projectiles are flipped. Animated player copies carry a render-only isPlayerVisual flag so the same wearer transform applies toGIF poses without affecting NPCs. Both renderers updated;RGB remains all-weapon cosmetic.

Ability Upgrades table recorded in ability-upgrades.js as inactive metadata only(enabled:false,no gameplay/UI imports). All11descriptions,rank costs andtotals saved. Await user directives;existingDevelopmentmechanics remainungated.

Stats Upgrades table recorded as inactive metadata in stat-upgrades.js.14definitions includeper-rank values,caps,costs andtotals.No gameplay/purchase behavior added;awaitdirectives,matchingAbilityUpgrades.

Other Upgrades table saved in other-upgrades.js as inactive metadata only:7entries,costs,totalcosts andfuturelimitvalues.No spawning/inventory/ban/Hardcore/refundbehavior enabled.

SuperSynnergyframework added:super-synergy-recipes(empty),rules(sharedone-per-runstate),system(progressHUD/hammerpickup).GoldenHammerPieces.gif3stagesdecodedforstatefuldisplay. GoldenCrafter supportsweapon+MAX/SuperItem andatomicconsumption. Bothpreviewsintegrated. Awaitfiveuserrecipes;noplaceholderSuperweaponsactivated.

Decagrammaton integration (Development)
- First real recipe is now registered in super-synergy-recipes.js; four future recipes remain undefined.
- Port decagrammaton.js (paired plasma/homing attack), decagrammaton-ultimate.js (star reference/viewport execution/flash and orange wave), and ultimate-hud.js with the shared crafting/skill modules.
- Both movement entry points integrate attacks, ultimate simulation/rendering, white enemy silhouettes and admin tests. Both HTML previews contain its EX compendium entry; movement.css contains its independent ultimate HUD style.
- Keep super-synergy-rules.js ancestor exclusions, item-catalog.js passive DB and consumed-item filtering, skill-cast-state.js independent ultimate timer, and skill-pattern-recognition.js star/retained EX routing together.
- Current Malkuth asset lives at sprites/items/malkuth.png; Decagrammaton icon at sprites/attacks/Decagrammaton_Icon.png.
- Regression suite: 85 files passed. Module graphs link; no browser visual/playthrough validation claimed.

Ultimate HUD revision: removed the standalone bottom-right ultimate label and ultimate-hud.js. Readiness is now a steady outer glow on Decagrammaton's weapon slot, layered above neighbouring slots; the glow turns off while its independent ultimate cooldown is active. Bitmap text canvases are tagged data-bitmap-text and forced transparent by the shared Development stylesheet, preventing inherited white canvas backgrounds.

Pickup re-entry integration: pickup-reentry.js supplies the shared per-drop leave-plus-1.5-second guard for tuning-system.js and crafter-system.js (normal and Golden). Their update signatures are now (player, previous, delta); both Development movement entry points pass simulation delta. Preserve this delta when migrating so pauses do not consume the delay. Tuning release detection uses the full player/pickup overlap, not just the player center.

Retained EX spray: princess-key.js now accepts the Decagrammaton loadout for EX-only emission and aims its unchanged straight blue cone at visible enemies. decagrammaton.js exposes setExMode to suppress ordinary emission during that spray without deleting existing rounds. Both movement entry points must set both attack modes from princessSkill.casting/sprayActive. Do not replace the EX with normal Decagrammaton volleys or change its cone/cadence.

Decagrammaton visual size is restored to its pre-experiment value (reference diameter x 2 x 0.8). Keep visual trail timing separate from gameplay movement: blue wake starts immediately and visual trailSpeed scales with diameter so the full plasma tail forms before its 0.12s fade. Pink trail timing is unchanged. The comparison preview at tests/plasma-comparison.html reflects the restored size; it has not been visually accepted in-browser.

Verified Decagrammaton render-only fix: luminous-nova.js now exports rememberPlasmaTrail/plasmaTrailPoints; decagrammaton.js records blue projectile motion after each movement step. drawLuminousPlasma uses the bounded traveled path when present and retains its existing straight path for other projectiles. Preserve this integration when migrating: it prevents rotating straight-tail spikes during homing/orbits, without changing diameter, fade, combat or firing mechanics. Controlled headless before/after images are in outputs/plasma-created-before.png and outputs/plasma-created-after.png. All87tests pass.

Admin equip UI: both previews now wrap separate loadout-test-sidebar and skill-test-sidebar panels in admin-test-sidebar. Keep equip weapon/synergy IDs in the former, #admin-equip-items for createItemEquipAdmin, and #admin-ultimate-tests in Skills. loadout-admin.js handles direct Hat LV1/MAX/awakened testing without altering permanent unlocks. Fullscreen CSS targets the shared scrollable wrapper.88testfiles passed; isolated layout screenshot in outputs/admin-loadout-preview.png.

Developer reward unlock bypass and fresh non-admin simulation added in both Development previews. Simulation objective unlocks are memory-only and never write real account progress. Generic isContentUnlocked/unlockContent API supports future weapon locks. Existing account unlocks remain localStorage per UID, not cloud synced.

Decagrammaton blue rounds no longer disappear when their homing target dies or is removed. They release target tracking and continue along their last heading, preserving normal lifetime, fade, collision and hit limits. Regression verifies survival, straight movement and normal expiry.

Plana base stats applied to both Development previews: HP70, baseATK130, baseSPD130, CRT10; additive SPD bonuses now include independent baseSPD. SIZE0.2 stored without visual scaling; characterSkills reserved separately. No future skill upgrades/UI added.

Level-up card left bar category colors: skills yellow, weapons blue, items/equipment green, retained on hover/focus/selection.

Level-up footer Reroll/Eliminate/Hold implemented via shared level-up-actions.js and menu integration in both previews. Developer10/10/5, rank-based normal access, isolated action selection mode, permanent per-run level-up elimination, next-level hold. Validation91 test files0 failures; module graph linked. No browser layout/playthrough validation.

Shared character stat display now includes baseATK/baseSPD bonuses relative to100%, in addition to additive upgrades/tuning; negative totals use correct signed percentages. Plana base display ATK+30%,SPD+30%,CRT10%,HP70/70. Existing item/buff CRT modifiers remain reflected. Four focused test files pass.

Plana CRT correction: baseCritPercent10 initializes through ensureCombatStats. Admin reset now restores per-character defaults instead of generic0CRT. Legacy dev-session snapshots skip old CRT field once; current explicit admin edits remain supported.

Bad Cooking implemented in both Development previews with procedural cached miasma, fixed per-enemy ticks, seven-level progression, MAX knockback, generic enhancement support, default reward availability and admin equip button. No pending Synnergies invented. Full reward pool exposed for randomized level-up selection and Files; apply validation uses full pool. Validation92 tests0 failures plus module graph; no authenticated browser gameplay/visual acceptance.

Bad Cooking visual-only revision: light translucent purple filled circle, softly feathered edge,24 independently phased particles rising vertically with fade-in/out. Removed dark haze, baked static flecks and orbital movement. Radius/damage/progression unchanged. Focused weapon regression passes; no browser visual verification.

Bad Cooking visibility:32 saturated purple particles,4-6px,85%peak alpha,up to52px ascent over1.5-2.1s; thin1.25px38%-opacity purple range outline. Radius/damage unchanged. Focused test passes and isolated headless screenshot visually inspected at outputs/bad-cooking-preview.png; fixture Development/tests/bad-cooking-preview.html, not authenticated gameplay.

Crafter successful level upgrades, enhancements, awakening and fusion no longer display the post-use notification box. Failure feedback remains available. Crafter system regression passes.

Molotov Cocktail implemented with full seven-level progression, fixed ground fire DoT, multishot throws, default availability,weight3 and Dakimakura icon.40frame napalm decoded from supplied GIF and drawn immediately after playarea, before other objects. Both previews include ready/update/reset/toggle/admin hooks. Level-up/File/Crafter/enhancement integration uses existing generic systems. Validation93 test files0 failures, module graph linked, headless texture preview inspected. Not full authenticated gameplay.

Racer Pass item +Super implemented with defaults/weight/icon/levels/descriptions; generic item pool now includes bothHat andRacer. SuperFiles accept Racerreplacement andowned/fullslots correctly. New shared size/knockback helpers reach autoattack geometry/visuals and eligible umbrellaEX; pickup magnet/display integrated. FlatSuperHP sync in ensurePlayerStats prevents stacking perframe. AdminLV1/MAX/Super controls added. Reward weightedselection uses definedweightvalues. Validation94tests0failures plusmodulegraph; no authenticated gameplay check.

Protocol SUPERNOVA display rename/newicon and Activate Protocol SUPERNOVA activationlabel replace Decagrammaton/Band of Atsilut in current menus. InternalIDs intentionallystable. Validation94tests0failures includingconstructor/icon/activation/bothHTMLmenus andexistinggameplayregressions.

Protocol SUPERNOVA EX/activation detail title uses sprites/protocol-supernova-plus.png instead of bitmap text in bothpreviews. Responsive width420pxmax/aspectpreserved;accessiblealtname;outside data-thin-text processing and directweapon-iconhide selector.

SaintPredator implemented withnewsharedconfig/constructor/levels andsaint-predator.js. Bothpreviewruntimeupdate/reset/draw/autotoggle/admincontrols;defaultrewardpoolandgenericCrafter/enhancementsupport. Sweptonehitprojectiles,randomvisibletargetselection,Hastecadence,RacerPassgeometry. Validation95testfiles0failures,modulegraphpass.Noauthenticatedgameplay/visualverification.

SafetyHelmetimplementedthroughitemcatalog/newdamageguardruntime safety-helmet.js. Bothpreviewsregisterguard,update/reset/drawshockwave. Normal5levels/weight4/defaultunlockandSuper40%+10%heal;sharedknockback10frames/speed10;nocooldown. Itemreward/Crafter/SuperFile/adminsinglebuttonroutesincluded. Validation97testfiles0failures,modulegraphpass,focusedCrafterHelmettestpass. Noauthenticatedgameplay/visualacceptance.

LifeJacket item andlife-jacket.js timerengine implemented. ShieldpoolseparatefromHP/adminshield,multiplicativeDRbeforeabsorption,Superfullshieldheal3s,15srefresh,pause-safeupdatebothpreviews. PlayerdamagepublishesHP/shieldresultandavoidsHPflashonshieldonlyhits.SafetyHelmetnegationpreservesshield. HUDsync/displayandnormal/Superrewards/adminintegration. Validation98testfiles0failures,modulegraphpass;noauthenticatedgameplaycheck.

ChisePlushiedamageeffectactivatedafteruserconfirmed1damageevery1.5seconds. Runtimealreadywireddebtengine;productionconfigenabled. Shield-firstdrainandoriginal30/20/10initialfractionsactive;timerspausewithgame. Validation100testfiles0failures.

2026-11-20 - Overheated Overclocking
Implemented Stat item (weight 2), three normal levels (+40/+60/+80% additive ATK), Super (+100% ATK and +200% Skill Damage, no drain). Normal drains 5% Max HP each active second down to 1 HP, bypassing damage/hit effects. Confirmed user rule: Life Jacket absorbs this drain only when Luminous Nova is also equipped. Unlock: complete a stage with Luminous Nova (It's Safe I Swear), persisted through the existing account-local unlock system. Added normal level-up/Crafter/File/admin progression and Super File replacement. Future penalty-negation item is supported by flags but not invented. Validation: 101 test files passed; Development/movement.js module graph linked. No authenticated gameplay test performed.

2026-11-20 - Special Pharmaceuticals
User requested Utility item, weight 1, max level 3, icon Special Pharmaceuticals.png; unlock by surviving 10 minutes as Plana in one run; reductions 33%, 66%, then negate item penalties.
Implemented catalog, reward eligibility, level-up/Crafter progression and admin equip/level button. Shared itemPenaltyMultiplier reduces Malkuth's Hat CRT penalty and Overheated Overclocking HP drain, retaining positive effects. No Super form invented. Paused time excluded from Plana survival objective; unlock uses existing account-local persistence. Chise deferred damage remains its timing mechanic, not erased as an item penalty.
Assistant: I値l add Special Pharmaceuticals with its three levels and Plana survival unlock, and connect it to the existing item penalties.
Assistant: The item now reduces Malkuth痴 Hat痴 critical-chance penalty and Overheated Overclocking痴 HP drain by 33%, 66%, then 100%, while preserving their benefits. I知 treating Chise Plushie痴 deferred damage as its damage-timing mechanic, so Pharmaceuticals won稚 erase damage already owed.
Validation: 102 test files passed; movement module graph linked. No browser gameplay validation.

2026-11-21 - Initial title menu
User: Im going to quickly add the other menus before continuing on items. For the initial page you meet when you first get into the game, please create a blue-archive like screen over the play area. Reference image supplied. Use title.png for now.
Actual available asset is sprites/title.jpg (no title.png found); used without editing artwork. Added Development/title-menu.js and title-menu.css, title markup and imports in both standard/optimized Development builds. Blue full-arena art, Operation Orbitrail heading, translucent bottom navigation, prominent triangle Play, Settings/music slider. Gameplay pauses while title is active; pause and level-up overlays blocked behind it; browser remains live. Play hides menu and focuses game; left/right and Enter/Space supported; Escape closes settings. Volume synchronizes with existing music slider. Other future menus not invented.
Validation: Existing 102 test files passed; new title-menu interaction test passed (103 total). Main movement module graph linked. Standalone headless Chrome visual fixture inspected at outputs/title-menu-preview.png; authenticated live gameplay not tested. Temporary Chrome profile removed after resolved-path verification.
Visible assistant updates: I値l add a title menu over the play area using title.png, with a blue interface and a prominent Play button based on the reference. I found sprites/title.jpg rather than title.png, so I値l use that artwork. The menu will keep gameplay paused until Play is selected, with music settings available from the bottom navigation. The title screen is connected to both Development builds. Play starts the game; keyboard navigation and music settings work while the game is paused. The layout preview looks good, and the existing 102 test files pass. Finishing a focused check; authenticated game page not tested.

2026-11-21 - Simulate Game entry
User: add a simulate game that is next to the preview game area in order to simulate going into the area and what it shows after logging in. Which should lead to the home screen
Assistant: I値l add a Simulate Game button beside the preview that opens the home screen, so you can test the flow after login.
Added adjacent Simulate Game button in both Development builds; enabled once game/title initialization completes. Fullscreen-preview handler enters existing focused preview and calls titleMenu.show(), which resets navigation/settings and pauses gameplay at home. Closes existing normal pause menu and cancels skill drawing. Does not change authentication or reset loadout/run. Existing preview and exit controls retained. Added simulated-entry interaction test and extended title reopening test. Both pass; main module graph links. No authenticated browser test.
Assistant: Simulate Game now sits next to Preview game area. It opens the focused preview on the home screen, including after Play. It uses your current login session without changing authentication.

2026-11-21 - Shop landing screen
User: For the buttons, to the left it should bring a shop icon for the first button. I have left a reference on what the initial store page should look like. This is the background Angel_24_Store.png. Sora should be on the left.
Implemented Shop icon left of Play in both Development title menus. New shop-menu.js landing panel uses supplied Angel_24_Store.png and Sora_Portrait.png on left, right-side Character Gacha / Buy Upgrades / Armory / Quit entries, bitmap font text, translucent blue header/footer/buttons. Future three submenu entries disabled, no purchases/unlocks/currency values invented. Quit/Escape/Shift return home; game remains paused through shop. Fixed left/right title navigation direction and restored Play focus on simulated entry.
Assistant: I値l add Shop to the left of Play and build its opening screen with Angel_24_Store.png, Sora on the left, and the menu options on the right.
Assistant: I found both the store background and Sora痴 portrait. I値l build the shop landing page now, with Quit returning home. Character Gacha, Buy Upgrades, and Armory will be visible but disabled until their menus are added.
Assistant: The shop preview shows Sora on the left and the four menu entries on the right. Shop opens from the home screen, and Quit or Escape returns home while gameplay remains paused.
Validation: shop-menu, title-menu and simulate-game interaction tests passed; movement module graph linked. Standalone Chrome screenshot outputs/shop-menu-preview.png inspected; no authenticated browser playtest. Temporary preview profile removed after resolved-path verification.

2026-11-21 - Main menu music
User: i have added main.mp3 for the default music to play when not in an active game
Assistant: I値l use main.mp3 for the home screen and shop, then switch to stage music when gameplay starts.
Added menu mode to existing streamed map-audio controller using Audio/main.mp3, looping, master music volume and mute controls, browser gesture unlock, same 900ms crossfade/unload. Both Development builds initialize in menu mode; Play switches to current stage/bank; Simulate Game returns to menu music. Shop retains home music. Stage changes and bank toggle do not interrupt menu track. Existing in-run pause retains stage music. Capture keyboard unlock precedes title navigation's key interception.
Assistant: main.mp3 now loops on the home and shop screens using the existing volume control. Play crossfades to the selected stage soundtrack, and Simulate Game switches back to menu music.
Validation: map-audio, title-menu and shop-menu tests pass; module graph linked. No browser audio audition performed.

2026-11-21 - Sora scale and shop button stagger
User: make sora bigger as if she is attending to you, make the buttons for the ship ones in the format of the reference image where each step is slightly offset to the right of the last, and upon selecting it, it moves left slightly
Assistant: I値l enlarge Sora and stagger the shop buttons to the right, with the selected button shifting slightly left.
Enlarged Sora portrait from 91% to 174% screen height, cropped below frame for attendant framing. Shop entries now support hover/focus selection and up/down keyboard navigation while unimplemented entries remain aria-disabled and perform no action. Selection shifts left 1.2cqw with a brief transition; reduced-motion disables animation. Initial rightward stagger visually inspected in screenshot.
User correction: offset to the left not right
Assistant: I値l reverse the stagger so each row sits farther left than the one above it. Selection will still shift the button slightly left.
Final corrected CSS: each successive row margin-left decreases by 1.6cqw; selected button translates another -1.2cqw. Both Development builds share CSS and shop controller. Title-menu and shop-menu tests pass. Temporary Chrome profile removed after resolved-path verification. Final leftward direction verified in CSS, previous screenshot represents superseded rightward version.

2026-11-21 - Upgrades menu
User: remember those upgrades i have added in the past? time to create the menu for them. This is what it looks like. Add a placeholder icon until further notice for the icon part. Three reference images supplied for Ability/Stats/Others.
Implemented shop-upgrades-menu.js reading existing abilityUpgradeCatalog (11), statUpgradeCatalog (14), otherUpgradeCatalog (7), without changing costs/descriptions or enabling effects. Buy Upgrades now opens menu in both Development builds. Left Ability/Stats/Others category buttons, right three-column scrollable card grid, placeholder icons, rank pips, yellow costs, selected cyan outline, lower selected name/description/cost panel with bitmap text and numeric highlights. Back/Escape/Shift returns to shop first; shop Quit returns home. Up/down/left/right keyboard card selection and mouse selection supported. Shop/Sora background retained. No purchases, account wallet values or gameplay stat mutations invented; this request implemented menu browsing only. Updated catalog comments to reflect UI usage while enabled settings stay false.
Assistant: I値l build the upgrades menu with Ability, Stats, and Others tabs, using your saved upgrade lists and placeholder icons.
Assistant: The saved lists are all present. I値l connect Buy Upgrades to a three-tab grid with rank markers, costs, and a description panel, keeping the existing gameplay effects unchanged for this menu pass.
Assistant: The menu now contains all 11 Ability, 14 Stats, and 7 Others entries. Selecting a card shows its description and cost, including highlighted stat values. I知 checking readability with Sora and the store background in place.
Assistant: The layout check and all 107 test files pass. Buy Upgrades now opens the catalog, and Back or Escape returns to the shop. Purchasing and applying upgrades are not connected yet.
Validation: 107 test files passed, movement module graph linked. Standalone Chrome bitmap-font preview visually inspected at outputs/shop-upgrades-preview.png. No authenticated browser playtest. Temporary Chrome profile removed after resolved-path check.

2026-11-21 - Shop header/footer sizing
User: also the top and bottem linings are completely off as they are too big as you can tell by the screenshot
Assistant: I値l shrink the shop痴 top and bottom bars and fix the oversized header and footer text.
Changed only shop header/footer CSS: header 14% to 8% arena height, footer content-height-plus-padding to border-box 5% with zero vertical padding and centered flex alignment. Bitmap SHOP label now fixed 3cqw height with intrinsic width, footer fixed 1.6cqw height with intrinsic width; important sizing prevents bitmap canvas inline styles from stretching/clipping text. Preserved Sora/menu/button composition. Shared rules cover landing and upgrade shop screens in both builds. Actual createShopMenu module and bitmap font rendered in standalone Chrome fixture; screenshot outputs/shop-menu-preview.png inspected with readable unclipped SHOP and bottom-right ESC: Back. Shop/menu-upgrade tests passed. Temporary browser profile removed after resolved-path verification.

2026-11-21 - Shared shop credits and upgrade action mode
User: also there is no back button, you are missing the credit counter where you put the back button for all menus for th e shop. Also make it so the upgrades you can hover over them to view. upon clicking on it, this will replace the description. Rightclick / shift to go back. Reference image supplied with Buy/Refund replacing description.
Removed top Back button from both Development builds; shared top-right shop header now shows existing credits icon and bitmap counter from getLootTotals().credits (existing collected session balance, no account wallet invented). Counter visible in landing and upgrade pages. Hover/focus previews upgrade description; click enters action mode with Buy/Refund buttons replacing description and cost while retaining selected name/icon. Action panel currently preview-only; buttons disabled because purchase/refund transactions and applying shop effects have not been implemented. Right-click/Shift/Escape backs out one layer: actions to description, upgrades to shop, shop to home. Updated footer hint. No credit spending or rank mutation.
Assistant: I値l remove the Back button, restore the credit counter in the top-right across shop menus, and add hover descriptions. Clicking an upgrade will open the Buy/Refund panel; right-click or Shift will go back.
Assistant: The credit counter now stays in the shared shop header. Hovering an upgrade shows its description; clicking replaces it with Buy/Refund controls. Right-click or Shift returns to the description first, then to the shop. Those controls are still previews and won稚 spend or refund credits yet.
Validation: shop-upgrades-menu, shop-menu and title-menu tests passed including hover/action/back layering; module graph linked. Actual shop modules and bitmap rendering inspected in standalone Chrome screenshot outputs/shop-upgrades-preview.png. Counter height subsequently adjusted from 2 to 2.8cqw for readability. Temporary Chrome profile removed after resolved-path verification. No authenticated browser playtest.

2026-11-21 - Inline temporary upgrade icons
User: can you generate create some tempary icons for all the upgrades for placeholds temparily witohut creating a new file based on the references
Assistant: I値l replace the question marks with distinct inline icons based on the references揺earts, swords, flags, and similar symbols. They値l live in the existing menu code, with no new asset files.
Added 32 distinct inline SVG placeholders directly in existing Development/shop-upgrades-menu.js, with shared shape snippets and a per-upgrade map. Ability symbols include crosshair, seedling, reroll arrows, trash, tuning sliders, hold bars, pencil, support kit, chat, wand and council building. Stats use heart, sword, boot, target/star, magnet, clock/lightning, regeneration heart, shield, cooldown clock, skill star, EXP flag, food, credits and enhancement sword. Others use receipt, red prohibition variants, skull and refund coin. Selected detail icon now updates to same SVG as card. Existing CSS sizes SVG inside bordered placeholder without extra image files. Modified existing test file for all 32 IDs and uniqueness; no new source/test/icon asset files created. Existing preview screenshot overwritten; actual SVG/bitmap layout visually inspected in standalone Chrome. Temporary browser profile removed after resolved-path verification. Shop upgrades tests pass.

2026-11-21 - Armory reference implementation
User supplied four scrolling Armory screenshots. Requested box counts to match planned items/weapons, missing Synnergy section tag filled, S.collabs means Super Synnergy weapons.
Implemented Development/armory-menu.js, HTML sections and shared CSS in both Development builds, enabled Armory shop entry. Reference counts inferred and validated: 17 Weapons +37 Items +25 Synnergy +5 Super Synnergy =84 total. Uses six-column sections in one scroll container, category tags blue/green/gold/purple, unknown question mark boxes, selected cyan border, shared top credit counter, lower icon/name/type/highlighted description and Found count. Populates 5 implemented non-starter basic weapons, 7 items, 1 Synnergy and 1 Super Synnergy. Applies existing account eligibility/developer unlocks; no fabricated future definitions. Found shows implemented unlocked catalog entries (14 developer), not a new persisted discovery tracker. Existing icon crops/rotations/flip honored; Princess and Key uses shared crossed-icon composer. Armory canvases explicitly transparent. Mouse hover/focus/click updates detail; arrow keys navigate and reveal selected cell; right-click/Shift/Escape returns shop. No Customize ban toggling implemented by this menu request.
Assistant: I値l add the scrolling Armory with 84 slots: 17 Weapons, 37 Items, 25 Synnergy weapons, and 5 Super Synnergy weapons. I値l populate the entries already in the game, leave future entries as question marks, and add the missing Synnergy section label.
Assistant: The Armory is connected to the shop, with one scrolling list for all four sections and the shared credit counter above it. Hovering or focusing a slot updates the description below. Existing entries use their current icons, including the crossed weapons for The Princess and the Key.
Assistant: The Armory has all 84 slots, including the missing Synnergy label and the Super Synnergy section. The layout check and all 108 tests pass. Right-click or Shift returns to the shop.
Validation: 108 test files passed; main movement module graph linked. Standalone Chrome screenshot outputs/armory-preview.png inspected for initial grid, correct artwork and transparent canvases. No authenticated browser playtest. Temporary browser profile removed after resolved-path verification.

2026-11-21 - Achievements landing and confirmed Armory meaning
User: Next is achievements, which is this. Image reference. Hovering over the box makes it bigger. achivements.jpg
User answered pending Armory question: Yes, disabled equipment (red slash means disabled from runs; question mark means unknown/not unlocked).
Added achievements-menu.js and home trophy entry in both Development builds. Supplied sprites/achivements.jpg background, centered ACHIEVEMENTS heading, Achievements/Fandoms/Fan Letters/Quit buttons matching reference labels. Hover or keyboard focus selects and scales box to 1.12 with white fill; reduced-motion removes transition. Up/down, Enter/Space, Quit, right-click/Shift/Escape handled. Three destination pages remain aria-disabled placeholders, no content/progression invented. Existing home music continues; gameplay stays paused. Simulate Game closes achievement hub and restores home selection.
Armory now reads existing selected-player disabledWeaponIds/disabledItemIds via title/shop callbacks: only unlocked disabled equipment shows red diagonal slash and dim icon; locked/future entries keep question mark. No Customize toggling added. Confirmed state meaning documented.
Assistant: I値l add the Achievements menu using achivements.jpg, with centered buttons that enlarge on hover like the reference.
Assistant: Confirmed: question marks mean unknown or locked, and the red slash means disabled equipment. I値l keep those states separate in the Armory while finishing Achievements.
Assistant: The Achievements hub is connected to the home screen. Its buttons enlarge on hover or keyboard focus, and Quit, right-click, or Shift returns home. The three destination screens remain placeholders until you provide their layouts or content.
Validation: 109 test files passed; module graph linked. Added Achievements interaction coverage and red-slash state test. Standalone Chrome screenshot outputs/achievements-preview.png visually inspected with actual bitmap font. Temporary profile removed after resolved-path verification. No authenticated browser playtest.

2026-11-21 - Leaderboard menu and home order
User: achivement button is to the left of shop button, and to the left of that is leaderboard. Reference for leaderboard. It shows either plana or arona for the character selected on the right.
Reordered both Development home navs Leaderboard / Achievements / Shop / Play / Settings. Added leaderboard-menu.js and shared HTML/CSS: ALL TIME heading, two columns of five ranked cards, Check Scores refresh, stage1-4/Endless filter, Plana/Arona character toggle with matching portrait on right, All Time display, My Score highlight, Quit, pagination and contextual return hint. Uses actual current createRunScore.results through callback, filters/sorts score snapshots; no online leaderboard, fake names/scores, or persistence invented. Empty entries say No score yet; note Current session scores makes source explicit. Added playerLevel to run result metadata without changing score formula. Existing main menu music continues; game paused while home leaderboards active. Right-click/Shift/Escape returns home. Unsupported em-dash source bytes corrected to UTF-8 ASCII hyphen after visual preview.
Assistant: I値l reorder the home buttons to Leaderboard, Achievements, Shop, Play, then add the leaderboard screen with Plana/Arona selection and character artwork on the right.
Assistant: There isn稚 an online leaderboard connection yet. I値l use real scores from the current session, with stage and character filters and a clear empty state.
Assistant: The button order and character selector are connected. The leaderboard shows rank, score, time, and level, with filters for each stage and Endless. Switching Plana/Arona changes the portrait on the right; right-click or Shift returns home.
Validation: 110 test files passed; module graph linked. New tests cover nav order, score sorting/filtering, portrait switch and empty state. Actual bitmap-font standalone screenshot outputs/leaderboard-preview.png inspected. No authenticated gameplay test or network leaderboard test. Temporary profile removed after resolved-path check.

2026-11-21 - Leaderboard positioning correction
User: character is on the left, see refernece image for box poitioning too
Assistant: I値l move the character to the left and match the reference: score cards across the middle, controls on the right.
CSS-only correction: character portrait left -5%, bottom -5%, width34%, height100%, opacity .65; score grid left16%, right28.5%, top13.5%, bottom7.5%; controls right2%, width22%, top13.5%; pagination below score columns at bottom1.5%. Character artwork behind left edge of score cards matches reference arrangement. Preserved filters, artwork switching, music and scores. Leaderboard test passed. Actual bitmap-font preview outputs/leaderboard-preview.png inspected; temporary browser profile removed after resolved-path verification.

2026-11-21 - Leaderboard settings popup
User: Also when pressing the settings button on the left, this ist he menu that pops up (settings screenshot).
Added lower-left gear button and centered blue leaderboard settings modal in both Development builds. Screenshot-based version row (Current, no fake historic version), Change Username inline display-name form, Show Hiscore Names and Use Username toggles with right-side checkboxes, red Delete Scores, bottom Quit. Dimmed board remains behind. Keyboard focus trap, name-field typing, layered right-click/Shift/Escape, and close-to-home cleanup handled. Display name/toggles are menu-session state and do not modify Firebase account identity. Delete Scores requires a second in-menu click and only clears createRunScore completed session result snapshots via clearResults(), preserving run kill counters and avoiding server deletion. Current online leaderboard remains unimplemented. Added clearScores callback through title menu in both runtimes.
Assistant: I値l add the leaderboard settings popup with the username, name-display toggles, score deletion, and Quit controls shown in the reference.
Assistant: The popup now has name-display toggles and a session display-name editor. Delete Scores clears the current session痴 score list after an in-menu confirmation. It doesn稚 change the account username or affect online data.
Validation: 110 test files passed; main module graph linked. Expanded leaderboard tests cover modal layering, name visibility, display-name editing, deletion confirmation and empty refresh. Actual standalone Chrome popup inspected in outputs/leaderboard-preview.png; subsequent targeted CSS replaces inline X labels with right-side checkboxes, increases control text, tints delete text red. Temporary browser profile removed after resolved-path check. No authenticated browser test.

2026-11-21 - Credits and roaming dorm
User: To the right of settings its the credits, credit the sprites and characters to nexon and blue archive. Music, credit the music producers of blue archive which is Mitsukiyo, Karut, and nor. To the left of the settings button is a button where it brings you to a blue archive style dorm which you can see plana and arona walking around in roaming, character gacha adds you more kit and characters in the dorm, but that will not be added for now. Credits reference image supplied.
Both Development home navs now include Dorm immediately before Settings, Credits immediately after Settings. Added credits-menu.js with bitmap-text attributions: Sprites & Characters / NEXON / Blue Archive; Music / Mitsukiyo / Karut / nor. Scrollable central panel, supplied achievements background, Quit/right-click/Shift/Escape home return.
Added dorm-menu.js with code-rendered blue-white furnished lounge (tiled floor, sofa, window, bookshelf, noticeboard, plants, rug/coffee table). Uses existing Plana and Arona sprite sheets and measured spriteLayouts, eight-facing walking animation, independent random roaming targets/speeds/pauses, furniture and room-boundary checks. Separate animation loop runs only while dorm active and is canceled on close. No gameplay state, loadout, enemy or timer mutation. No gacha/furniture collection/new characters added. Home main.mp3 continues in both pages.
Assistant: I値l add Dorm to the left of Settings and Credits to the right. Credits will list the character/sprite and music attributions you specified. The dorm will have Plana and Arona roaming, with gacha left for later.
Assistant: I didn稚 find a dorm background asset, so I値l build a simple blue-and-white room around the existing animated sprites. Plana and Arona will wander independently, pause between walks, and stay clear of the furniture.
Assistant: The dorm preview shows both animated characters in the furnished room. Credits are also connected, listing NEXON and Blue Archive for sprites/characters, and Mitsukiyo, Karut, and nor for music. Both pages keep the menu music playing and support Quit, right-click, or Shift to return home.
Validation: 111 test files passed; main module graph linked. New tests verify navigation order/attribution text, bounded roaming over 4000 steps, no duplicate RAF on reopen, canceled RAF on close and credits return. Standalone Chrome outputs/dorm-preview.png and outputs/credits-preview.png visually inspected. Temporary browser profile removed after resolved-path verification. No authenticated browser playtest.

2026-11-21 - Play opens kit selection
User: upon hitting play, it brings you to the kit selection screen and it allows the user to choose plana or arona. Each character has a different kit. However only plana and arona kit has been added. Only planas has been completed mainly, Aronas skills are not even done yet. The hovered character will have a light flashing white opacity over it to indicate its selected. The character animation on the bottem left changes between running right and standing facing right at times. Reference image supplied.
Added kit-selection-menu.js, markup and CSS in both Development builds. Play opens two-kit chooser instead of immediately resuming world; main menu remains active/paused and menu music continues until confirmation. Hover/focus/arrow previews Plana or Arona, original portrait with white silhouette pulse, faint side portraits, base HP/ATK/SPD/CRT rows, weapon/EX description columns. Plana uses configured HP70/ATK1.3/SPD1.3/CRT10 and existing Umbrella/Launch. Arona uses existing configured HP140 and neutral baseline ATK/SPD/CRT, starting weapon/skills explicitly unfinished, no attacks invented. Bottom-left sprite uses existing measured sheet layout, right-facing row6, alternates 3 seconds running with 3 standing; redraw on source image load prevents blank preview. Click/Enter confirms selected kit via existing switchCharacter callback, then hides home and switches stage music; right-click/Shift/Escape returns home without changing character. Animation loop canceled on confirm/cancel/home reset. No new gacha/extra characters/run-reset behavior invented.
Assistant: I値l make Play open kit selection first, with Plana and Arona as the two choices. I値l add the pulsing white hover highlight, stats and kit details, plus a bottom-left sprite that alternates between running right and standing right. Arona痴 unfinished skills will be labeled clearly.
Assistant: Play now stays in the menus until a kit is confirmed, then selects that character and starts gameplay. Hover or arrow keys preview a kit; click or Enter confirms it. Right-click or Shift returns home without changing the active character.
Assistant: The preview now shows the flashing portrait highlight and the lower-left sprite, with separate HP, ATK, SPD, and CRT rows. Plana痴 weapon and EX details are filled in; Arona痴 unfinished kit is labeled. The kit-selection checks and all 112 tests pass.
Validation: 112 test files passed before final targeted preview refinements; updated kit-selection test passed after image-load/stat-row refinements. Main module graph linked. Actual bitmap/font/sprite fixture outputs/kit-selection-preview.png visually inspected. Temporary Chrome profile removed after resolved-path verification. No authenticated gameplay playtest.

2026-11-21 - Kit selection stat bars
User: for character select make it so it has slider values like this as well (HP/ATK/SPD/CRT cyan-bar reference).
Assistant: I値l add blue stat bars beside HP, ATK, SPD, and CRT in character selection, matching the reference.
Replaced plain kit stat rows with read-only cyan comparison bars, existing shared stat icons, white bitmap labels and right-aligned values. ATK/SPD formatted as 1.30, CRT as percent, HP integer. Actual base stats unchanged; display normalization HP140, ATK2, SPD2, CRT20. Bars clamp to 0-100%; not editable sliders. Kit selector test passed. Actual rendered outputs/kit-selection-preview.png visually inspected for rows/bar/number alignment. Temporary profile removed after resolved-path verification. Both builds use shared menu/CSS.

2026-11-21 - Pause EXIT confirmation to home
User: When pressing exit on the pause menu it brings this, and if quit, you go back to home page. QUIT? Yes/No screenshot supplied.
Replaced pause EXIT navigation link to Development index with local button. Added centered blue QUIT? alert dialog in both Development builds, Yes/No bitmap buttons, selected white state, hover/focus and keyboard navigation. Underlying pause card hides while left stats remain; game remains paused. No/right-click/Shift/Escape cancels confirmation and stays paused; Yes restores pause/canvas inert state then invokes titleMenu.show() callback in both runtimes, returning to home and main menu music. Existing separate developer Exit game preview control retained. Confirmation hint replaces resume hint while dialog open. No browser confirm/prompt, page navigation, or reset of run/loadout added.
Assistant: I値l add the QUIT? confirmation to the pause menu痴 Exit action. Yes will return to the home screen; No will return to the pause menu.
Assistant: Exit now opens the confirmation while the game stays paused. No, right-click, or Shift returns to the pause menu. Yes closes pause, returns home, and switches back to menu music.
Validation: 112 test files passed; module graph linked. Expanded pause test covers Exit, No/right-click cancellation preserving paused state, Yes restoring canvas and invoking home callback exactly once. No authenticated browser playtest or screenshot render for this change.

2026-11-21 - Mode and Stage 0 selection after kit
User: After you select a character you go to this screen. Only endless is avalible currently. Then after selecting one you get to choose stage. However theres only one endless map map, which is the mixed one currently. It should be STAGE 0 - Mixed. Mode/stage reference screenshots supplied.
Extended existing kit-selection menu into kit -> mode -> stage -> gameplay phases. Selected kit stats, animated sprite, weapon and EX details remain at top during followups. Stage Mode and Time Mode disabled; Endless only enabled. Endless goes to single STAGE 0 - Mixed choice with four existing map images as mixed preview. No other stage choices/maps invented. Click/Enter confirms each phase; right-click/Shift/Escape backs up one phase, then home. World remains paused and main.mp3 continues until final stage confirmation. Staged character choice is committed only at final start. Both runtimes store selectedRunMode='endless', selectedStageId='mixed' and launch existing mixed-map progression; internal late-game endless phase flag is not forced early, preserving campaign scheduling/foes/transitions. Selected Endless run now records final defeat score even before internal late-game endless phase.
Assistant: I値l add mode and stage selection after kit selection. Endless will be the only enabled mode, followed by a single stage option: STAGE 0 - Mixed, which launches the current mixed-map game.
Assistant: The flow is now kit, mode, stage, game. Stage Mode and Time Mode are disabled. Endless leads to STAGE 0 - Mixed, and right-click or Shift steps back one screen. The selected kit details stay visible above both choices.
Assistant: Both screen previews look correct, and all 112 tests pass. Confirming STAGE 0 - Mixed launches the existing mixed-map flow. I also made sure a defeat in the selected Endless run records a final score before the late-game endless phase.
Validation: 112 test files passed; extended kit phase/back tests passed. After final defeat-condition adjustment, run-score and kit tests passed again. Main module graph linked before final adjustment. Actual bitmap/sprite previews outputs/kit-mode-preview.png and outputs/kit-stage-preview.png visually inspected. Temporary Chrome profile removed after resolved-path check. No authenticated browser playtest.

2026-11-21 - Preparation after stage selection
User: After stage selection its this page where you can add a Support item if you have unlocked them, and a [Student Halo] if you have unlocked it as well. Preparation screenshot supplied.
Extended kit selector with fourth Preparation phase after STAGE 0 - Mixed. Top kit stats/animated sprite/weapon/EX details retained; PREPARATION heading, Support Item and Student Halo slots, slot hover/focus detail, large triangular GO. Stage confirmation no longer starts run; GO alone commits kit and starts gameplay. Right-click/Shift/Escape backs Preparation -> Stage -> Mode -> Kit -> Home. Keyboard up/down previews slots, left/right focuses GO; Enter on GO starts. Existing Supports ability rank/content unlock checked; Student Halo uses explicit future player.studentHaloUnlocked or content unlock 'student-halo'. Developer automatic unlocks show None. Normal locked slots show lock icon and unlock message. No Support or Student Halo definitions currently provided, so no selectable fake options/effects, both null IDs in launch configuration. Student Halo slot is distinct from old proximity Halo damage formula. No extra shop purchases or unlock methods invented.
Assistant: I値l add a Preparation screen after stage selection, with Support Item and Student Halo slots plus a GO button. I値l connect the slots to the existing unlock checks and leave their item lists empty until those options are defined.
Assistant: Stage confirmation now opens Preparation instead of starting immediately. The slots show Locked when unavailable, or None when unlocked but empty. GO starts the game; right-click or Shift returns to stage selection.
Validation: 112 test files passed; main module graph linked. Extended kit tests cover Preparation before launch, normal/developer gate states, no invented items and layered Back. Actual rendered outputs/preparation-preview.png visually inspected. Temporary browser profile removed after resolved-path verification. No authenticated browser playtest.

2026-11-21 - Support Items and Supports ability purchase
User: Support item is unlockable via shop in ability. The support item includes No support (the red slash). Projectile Shield: Protects from projectile attacks for 30 seconds. Cooldown 90 seconds. Heal Potion: Instantly heals 33% of Max HP. Cooldown30 seconds. Quick Dash: Dashes forward in moving direction, and gains invincibility for1 second. Cooldown10 seconds. Cast Net: Cast a net in front, pulling targets together and collect all EXP and Credits. Cooldown15 seconds.
User: please continue
Implemented Development/support-items.js shared definitions/icons, activation/update and Support HUD control. Preparation cycles five choices via arrows or left/right while Support slot focused; details highlight supplied durations/cooldowns. No Support uses red slash. Selection carried by GO into character.supportItemId, runtime support state reset on run selection; Student Halo remains separate and empty. Supports gate checks existing Ability rank/content unlock; developer default access retained. Enabled only Supports purchase in Ability shop for existing catalog1000 Credits using spendCredits and unlockContent (existing account-local/simulated profile persistence). Shows purchased pip/SOLD, prevents repeat or unfunded purchase, refreshes shared credit header. Other shop purchases and refunds remain unconnected.
In-game support button bottom-left and C shortcut; respects pause, text inputs and cooldowns. Projectile Shield30s blocks incoming boss projectile/tank-round/artillery projectile damage, not contact/slam/charge. Shield cooldown90s starts at activation. Heal Potion floors33% MaxHP via existing healPlayer, clamps max, cooldown30s. Quick Dash uses held movement or facing, .18s at1000 worldpx/s through existing player obstacle/bounds resolution, invulnerability1s, cooldown10s. Cast Net forward cone320px,120-degree aperture pulls toward point150px ahead using existing resistance-aware knockback (.3s, no added damage/stun) and immediately collects all ground EXP/Credits only, preserving notes and all other pickup systems; cooldown15s. Distances/speeds are implementation defaults since not specified. Support timers update only while gameplay runs. Light procedural shield/ring/net visuals; no asset files invented. Hostile damage uses optional projectile flag; ordinary damage/deferred damage rules preserved.
Assistant: I値l add all five Support choices to Preparation and keep them gated by Shop, Ability, Supports. I値l also wire up their effects and cooldowns, with a support button and keyboard shortcut during gameplay.
Assistant: I値l use C as the support shortcut. Quick Dash will use movement direction, falling back to facing direction when idle. Cast Net will pull enemies in front and collect dropped EXP and Credits, leaving other pickups in place.
Assistant: The effects are wired up: Projectile Shield blocks projectile damage, Quick Dash grants one second of invincibility, and Heal Potion restores HP. Cast Net pulls enemies in a forward cone and collects EXP and Credits. Cooldowns advance only while gameplay is running.
Assistant: I知 also connecting the Supports purchase in Ability upgrades so it unlocks Support selection, using the listed1,000-Credit cost. Developer accounts retain access; the other shop upgrades will remain unchanged.
Assistant: All five choices are available in Preparation, and the layout check looks correct. The tests pass for effects, cooldowns, shop unlocking, pause behavior, and collecting EXP/Credits without collecting other pickups. All113 test files pass.
Validation:113 test files passed; main module graph linked. Added support effect/input/real loot tests and extended kit selection/purchase tests. Actual preparation bitmap/icon preview outputs/preparation-preview.png inspected. Temporary Chrome profile removed after resolved-path check. No authenticated gameplay playtest. During implementation a guard was initially inserted into addPlayerExp; inspection caught it, it was moved to damagePlayer, and EXP regression coverage passes. Initial isolated loot fixture needed game-config globals and was corrected.

2026-11-21 - Home button caption size and hover visibility
User: make the text for the buttons all the same size and they only show up if you are hovered over it
Assistant: I値l make the home-menu button labels a consistent size and hide them until hover. They値l also appear on keyboard focus.
Scoped to home icon navigation captions (Leaderboard/Achievements/Shop/Play/Dorm/Settings/Credits). Shared intrinsic-width bitmap canvases at1.7cqw height replace per-word stretching. Caption containers keep same10cqw width/2cqw height while visibility hidden, preserving positions. Hover or keyboard focus-visible reveals caption; selected class alone does not reveal it. Button aria-labels retained. No submenu/action text hidden. Shared CSS applies both builds; existing title-menu test passed.

2026-11-21 - Preparation slot alignment
User: boxes for support item and student halo are misaligned
Assistant: I値l align the Support Item and Student Halo boxes while keeping the support arrows in place.
Changed preparation rows to shared four-column CSS grid: label / reserved left-arrow / fixed8cqw slot / reserved right-arrow. Both slots use same grid column3 and border-box sizing. Halo reserves arrow space even without actual controls; Support controls occupy columns2/4. Preserved icons, descriptions, GO and selection highlight. Kit-selection tests passed; actual outputs/preparation-preview.png inspected with aligned slot edges. Temporary Chrome profile removed after resolved-path check.

2026-11-21 - Remove in-game Support HUD
User: dont need to show the support item in game. Screenshot of Heal Potion [C] HUD supplied.
Assistant: I値l remove the in-game Support display and keep the C shortcut working.
Removed Support HUD button markup from both Development builds, associated CSS and per-frame bitmap/icon updates from support controls. C activation, gameplay-paused cooldown updates, support effects and preparation selection retained. Support/loot/input and kit selection tests passed.

2026-11-21 - Icon-only Support under portrait
User: instead show just the icon with the same cooldown timer as the weapon skills underneath the portrait. Reference image supplied.
Assistant: I値l add only the Support icon beneath the portrait, using the same cooldown overlay as weapon skills and no text label.
Both Development HUDs wrap portrait in fixed80px column with36px Support icon beneath and8px gap. No text label, frame or clickable activation button. HUD reads selected Support and unlock state, hides No Support/locked options, caches inline SVG by ID and applies existing .hud-slot-cooldown conic sweep using remaining/definition cooldown, same as weapon EX skills. Aria label reports ready/cooldown without visible text. C shortcut unchanged; support simulation/effects unchanged. Shared HUD update updates icon/cooldown before portrait cache early return. Existing Support tests pass; main module graph links. No new browser render for this small HUD change.

2026-11-21 - Quit confirmation matches Pause
User: make the quit confirmation menu more like the pause menu when you press quit on the pause menu
Assistant: I値l restyle the quit confirmation to match the pause menu痴 panel, borders, and buttons.
Quit confirmation now shares actual .pause-menu-card panel/button CSS: same cyan striped background, rectangular white border, shadow, width/padding/gaps, button dimensions and bitmap scaling. Removed separate clipped-corner styling and viewport-scaled font overrides. Yes selection still uses same white hover/focus style. Shared mobile panel rule also applies. Yes/No/return-home behavior unchanged. Pause tests passed; standalone bitmap preview outputs/quit-confirm-preview.png inspected. Temporary browser profile removed after resolved-path check.

2026-11-21 - Session-persistent admin preferences and Instant Start
User: add a admin toggle to just instantly start a game that is remembered by session storage, same with all settings on the admin panel as to make testing easier
Added Admin tools / Instant start game (skip menus) checkbox in both Development builds. Enabling starts current restored testing avatar/loadout immediately; on reload it waits until assets/admin initialization complete then bypasses home, kit, mode, stage and preparation with titleMenu.startTesting(). Existing pause resumes before start. Keeps selected test loadout and current support instead of running normal kit/reset callbacks. Existing Simulate Game still opens home when desired. Authentication/admin gate unchanged.
Reworked dev-session.js from prior live-server-only/manual-reset policy to persistent per-path sessionStorage across both ordinary refresh and Live Server/Vite reloads. Latest user request overrides older manual-refresh reset behavior. Capture now includes toolbar, admin panels, both sidebars, clock inputs, sprite test form; checkbox/radio/select/text/number values, distinct data-based keys for unnamed combat controls, selected avatar, persistent aria-pressed toggles (including simulated account), nested detail panels and admin open state. Excludes file/password fields, NPC ephemeral selections, fullscreen/pause toggles and one-shot spawn/cast/action buttons. Event snapshots run in a microtask after handlers, plus synchronous pagehide/live-reload snapshot. Toggle restore retries boundedly for music's first-click unlock behavior. Old ambiguous unnamed-field snapshots ignored to avoid applying one value to every combat stat.
Runtime preference hooks save selected map, per-avatar equipped weapon/item definitions with levels/enhancements, support selection, max-order sequence and equipped Tuning Parts. Restores through existing map selection and existing controls; no enemies, HP/EXP, active cooldowns, action casts, elapsed gameplay or spawned pickups restored. Current map and arrays validated against known runtime objects/slot capacities. Session settings isolated by standard/optimized page pathname. Browser sessionStorage lifecycle applies; no account/server preference writes.
Assistant: I値l add an Instant Start Game admin toggle to skip the menu flow during testing, and extend session storage to restore admin-panel settings after reloads.
Assistant: The current storage only survives live-server reloads and misses the Skills sidebar controls. I値l cover those controls and make settings survive manual refreshes within the same tab, without replaying actions such as spawning enemies or casting skills.
Assistant: Instant Start now skips directly into the game after assets load, using the restored test setup. I知 also saving the selected map, loadouts, equipped Tuning Parts, toggles, and panel states. Simulate Game will still let you open the normal menu flow.
Assistant: The reload checks pass for manual refreshes and live-server reloads, including Instant Start, sidebar controls, loadouts, and panel states. The full regression suite is still running.
Validation:113 test files passed; targeted dev-session/title tests passed after final small restore refinements; main module graph linked. Tests cover manual/live restore, Skills sidebar and Instant Start value, distinct unnamed controls, settled toggle capture, detail/runtime state, path isolation, fresh-session defaults, and title menu bypass. No authenticated browser reload/playtest performed.

Live Server reload race corrected: session snapshot writes are gated until settings restoration completes. Repeated reloads while game assets initialize retain the previous snapshot. Runtime loadouts restore after form controls; repeated restore calls do not replay stale values over user edits.

Latest reload policy: admin preferences persist; weapons/items/character-skill/tuning loadouts reset to fresh defaults on reload. Removed runtime loadout/tuning restoration and ignore legacy gear snapshots. Map preference remains restored. This supersedes earlier notes about preserving equipped gear.

## Boundy Bloons - Cheering Balloons EX
- Cast pattern: three concentric circles. Available in EX skill reference and admin cast testing.
- Snapshots all living on-screen enemies at cast time; shuffled drops occur across one second, one balloon per enemy. Sizes vary between 0.75x, 1x, 1.25x and 1.5x normal, retaining current weapon damage, bounce, duration and knockback behavior. EX damage receives skill modifiers.
- Three-ring recognition is distinct from Orbital Compass's valid two-ring drawing. Round inner loops cannot substitute for Luminous Nova's diamond. Both movement builds are integrated.

## PRST Honars - Moustache Medal EX
- Shield-outline casting pattern, registered with global drawing safety, EX reference and admin testing in both movement builds.
- Four broad walls travel in cardinal directions from the cast location to the current screen edges over one second, then remain until the eight-second attack ends.
- Uses current medal damage, Flat/Racer size/damage bonuses and knockback. Hits flatten targets for eight seconds; rectangular swept wall collisions cover the visible shield width. Normal autoattacks continue.

## You really are bad at cooking - Bad Cooking EX
- Knife-outline pattern; admin testing, both movement builds and EX library integrated. Provisional duration 10 seconds pending user's duration selection.
- Active weapon attacks/projectiles gain following miasma fields using current Bad Cooking radius, damage and hit interval. New attacks gain fields during the buff; removed attacks lose them. Overlapping EX fields share a per-enemy cooldown and receive skill damage modifiers. Normal player miasma stays independent.
- Source accessors added to all current basic projectile/area weapons, umbrella, bayonet, Supernova beam origins, Luminous Nova, Princess and Key and Protocol SUPERNOVA. Effects stop on expiry/reset/unequip and pause with the game.
- Cached miasma texture reused with eight rising particles per extra field; offscreen painting culled; enemy spatial index handles broadphase. No projectile behavior changed.

## Bad Cooking EX cleaver pattern correction
- Replaced narrow knife with a broad rectangular cleaver blade and smaller handle on the left, matching the user's sketch. Two strokes can be drawn in either order/direction, with small closure gaps tolerated.
- Updated both EX reference diagrams and recognition. Missing handle and other existing skill symbols remain rejected; gameplay unchanged.

## Squeeky Clean - Maid Force EX
- Five-pointed star casting pattern, shared gradient reference diagram, EX metadata and admin cast mapping in both movement builds.
- Temporarily overrides scent spread chance to 100% for 10 seconds. Applies on hit to existing scents, new shots and descendants; current level's damage, range and scaling remain intact.
- Timer follows game delta, ends exactly at its substep boundary, resets on owner/weapon reset, and never permanently changes projectile chance values.
- Validation: normal Maid Force and new Squeeky Clean functional tests passed; both movement module graphs linked; 76 canonical/rough cases across 19 EX skills passed.

## Alpha 1.0.0 live release
- Published current Development gameplay as Alpha 1.0.0 at https://orbitrail.web.app (Firebase site orbitrail, project orbitrail-c6ff3, Hosting version 1bf227b12eac0abf).
- tools/build_live.py creates public/ from explicitly included login/runtime files and assets. Game/ contains the production runtime; Development/ keeps the admin-only development entry. Hosting now serves public/ and runs the builder before deployment, excluding activity archives, tests and tooling.
- Login/guest entry routes through project.html's manual loading screen to Game/movement.html. Game content stays hidden until session access and tracked assets are ready; full viewport presentation is applied before initial canvas measurement, and the loader then fades out to the home menu.
- Live defaults: random seed/spawns, invincibility off, no dev-session preference restoration. Developer content-unlock bypass still checks the actual admin UID; guest unlock storage remains transient.
- Added Pop out game to the live header and Development toolbar. It opens a same-origin resizable window with inherited tab auth/guest state and a fresh game session, not a transfer of an active run. Blocked pop-ups show a message. Developer-only live header link opens the admin lab.
- Verification: 163 test files passed; four development/release module graphs linked; static asset references had zero missing files or case mismatches. Live HTTP checks returned 200, runtime SHA256 matched release.json, and transcript/test URLs returned 404. Browser automation host was unavailable, so visual login/pop-out testing was not performed.

## Alpha 1.0.0 loading failure correction
- User reported the public game stopping at 95% with the generic asset-loading error. The release builder copied only top-level Development runtime files and omitted Development/generated/, causing startup boss/effect PNG loads to reject. Earlier static checks covered imports/HTML but missed string-based animation manifest sources.
- Builder now recursively includes generated animation assets in both Game and Development output, and validates string-based runtime asset references before deployment. It checks 3,648 references, including 3,380 generated PNG references; all pass. The unused legacy font21 sheet is explicitly excluded from this active-asset audit (no current UI uses it).
- Regenerated missing font-thin.png with the existing project font script; corrected legacy Arisu GIF metadata path to the present updated GIF filename. Startup catch now reports the actual error/asset in the loading screen and logs the error.
- Alpha build/access/pop-out tests and font regression pass. Deployment and live PNG checks follow.

## Pop-out handoff, surround and Account menu
- Main page now becomes an opaque black notification screen after successfully opening a pop-out. Its arena is inert, gameplay is paused and music is suspended without rewinding. A focus-window button is available; blocked pop-ups leave the original page usable.
- Pop-out windows omit the Pop out game button. Main window polls for closure and also checks on focus, removes the blackout and resumes its existing game/music automatically. This restores the parent's existing session, not a transfer of the separate popup run.
- Added cyan/blue academy grid, radial lighting and diagonal panels in the surrounding space outside the game.
- Added Account immediately right of Credits, with bitmap labels/details, guest status or current Firebase display name/email, Back and Sign out. Existing account authentication is reused; no credentials/settings changed.
- Both movement builds include the detached pause state. Added handoff/account tests and music suspend/resume regression; deployment follows after full checks.

## Account and guest saves (Firestore)
- Connected to the user-created `(default)` STANDARD / FIRESTORE_NATIVE database in `nam7` (US multi-region). Earlier Montr饌l preference was not applied because the user's subsequently created database is already in nam7; the existing database was preserved.
- Each signed-in account uses `accountSaves/{Firebase UID}`. Guests never read/write Firestore and keep a separate `orbitrail.save.v1.guest` session-storage envelope; account caches use `orbitrail.save.v1.{UID}`. Guest Account action says Sign in. Guest data is not silently merged into an existing account. Login warning now explains tab-only guest persistence.
- Stable registry: Development/save-schema.js contains 86 permanent content IDs and 32 upgrade IDs. Display-name changes never change IDs (e.g. decagrammaton remains the internal Protocol SUPERNOVA ID). Flags are integer 0/1; ranks are integer 0..10. Example fields:
  flags["unlock:weapon:aris-laser"] = 1
  flags["disabled:item:life-jacket"] = 0
  flags["unlock:achievement:soaking"] = 1
  ranks["upgrade:supports"] = 1
- Saved: content/achievement unlocks, disabled equipment flags, upgrade ranks, Credits/Secret Tech Notes, audio/leaderboard preferences and up to 100 run summaries. Existing per-UID local unlock arrays migrate once without deleting the old copy. Developer unlock bypass stays virtual, not mass-written to cloud saves. Unimplemented upgrades remain unimplemented; this adds their stable storage IDs.
- Run level, current weapon/item loadout, HP, map and internal timer still start fresh on reload. Dev testing controls retain their separate existing session-store mechanism.
- Session cache updates immediately; coalesced field patches save to Firestore with bounded waits/retry backoff. Pending patches survive refresh and overlay stale remote values; per-document realtime updates synchronize account progress across parent/pop-out windows. Cloud failures remain visible in Account while session-first play stays usable.
- firestore.rules restrict get/create/update to the authenticated UID, prohibit listing/deletion/guest access and validate fields/value bounds. These are prototype rules tested against Firebase's emulator; client-owned progress is not authoritative anti-cheat.
- Tests: save-store/runtime hooks, guest/account separation, guest Sign in, offline recovery, stable IDs, cloud patch/restore, first-login full profile and negative rule cases. Existing 168 test files passed; release asset checks and module graphs passed. Deployment follows.

Safety Helmet range correction: ripple visual and knockback now stop within the 140px base Bad Cooking radius instead of expanding to viewport corners / pushing distant targets. Negation chances, knockback strength/duration, Super heal and animation timing unchanged. Updated description and regression covers distant-target rejection and bounded visual radius.

## Account editing and prepared username sign-in
- User requested username sign-in and editing username/display name/password/deleting accounts from Account. Read-only Cloud Billing check confirmed billingEnabled=false. User explicitly chose to keep Spark and prepare the username backend only; billing and auth providers were not changed.
- Live-compatible Account editor adds display-name updates, password change with current-password reauthentication and matching new passwords, password reset email, and irreversible account deletion requiring current password plus exact DELETE confirmation. Password inputs are cleared after actions/closing and never saved to progress/storage/logs.
- Spark deletion pauses cloud save writes, deletes only the authenticated user's saved progress, then deletes the Firebase Auth account and clears that UID's cache/legacy unlock entry. The UI reports partial failures and permits retry; it does not automatically delete an account via development tooling.
- firestore.rules now permits deleting only the owner's save when auth_time is within the last five minutes. Reads/updates remain owner-only; other collections remain denied. Official emulator verifies stale-session and cross-account deletion denied, fresh owner deletion allowed.
- account-service-config.js keeps usernameServiceEnabled=false. Email sign-in remains live; disabled username editor explains availability. Username sign-in helper and unique-username form are wired for future activation, not advertised as functioning on Spark.
- Prepared locally in functions/: callable usernameLogin, claimUsername, getAccountProfile, deleteAccount and retryable Auth-deletion cleanup. Username mapping is private/server-only; Firebase verifies the password before a custom token is returned. Case-insensitive usernames have 3-24 letters/numbers/underscores; display names remain separate. Existing users will sign in with email once to claim a unique username after backend deployment. Functions README lists future explicit Blaze/deployment/IAM prerequisites. No Functions source configured/deployed and no billing change made.
- Validation: 170 test files passed, emulator account/save rules tests passed, prepared backend core tests and actual Firebase export loading passed. Both movement and login module graphs linked. Asset validation/release checks passed. No browser visual test claimed. Deploying only Hosting and Firestore rules.

Secondary developer login: Nora is a real Firebase password-authenticated account with a fixed alias. Content unlock entitlement is separate from the primary-only Development guard. Nora's Development button opens the primary developer sign-in page. General username backend remains disabled on Spark. The internal alias has no recovery inbox; current-password changes remain available.

Armoury fix: unlocked basic weapons/items now toggle their disabled list on click when Customize is unlocked (including developer virtual unlocks). Hover remains inspection-only; red slash reflects disabled state. Shared level-up filter now respects disabled Supernova/Luminous Nova too. Account persistence continues through disabled equipment flags.

Armoury persistence correction: single click remains the action in both directions. Equipment changes now dispatch an immediate save event; polling snapshots equipment/ranks before writes to avoid save subscriptions restoring stale disabled lists.

Settings fix: home volume binds to .title-settings range/output, with filled track synced to the main audio control. New accounts default to 100%; saved volume remains authoritative. Home/pause share account-owned Shift-back and tab-pause toggles, stored under setting:shift-back and setting:pause-on-tab-leave (0/1 flags). Defaults enabled; returning to tab requires manual resume. Existing Firestore flag rules already accept these stable IDs; no rules deployment needed.

Achievements hub labels: Fandoms renamed Club Goals; Fan Letters renamed Monotexts. Placeholder destinations unchanged.

Shop purchasing: removed Supports-only purchase restriction. All catalog entries now use current saved ranks for next cost, cap, pips and SOLD. Buy spends Credits; Refund reverses the last rank at its original price; Refund All reverses recorded ranks. shop-upgrade-change persists ranks and corresponding unlock flags immediately. This connects shop transactions; remaining unimplemented gameplay effects are still pending.

Alpha 1.0.1: grouped account login, armoury, settings and shop fixes. Automatic release policy recorded in AGENTS.md; Development/release-version.json is the authoritative version used for build page titles and release manifest. Major for milestones, minor for significant content, patch for grouped small fixes; default rollover at 10 patches.

Alpha 1.1.0 - Connect purchased shop upgrades to actual gameplay. Shared shop-effects reconciliation applies stat bonuses once and reverses them on refund; base Plana 10% Crit becomes 12% at Crit Up rank 1. Ability gating follows actual purchased ranks even for content-unlocked accounts. Added rank/cap/bans/spawn/currency/cooldown/regen consumers and checks. Pending chat/enchantment/council/food systems have Buy disabled. Runtime game-window badge is now regenerated from release-version.json with page titles/manifests. See UPGRADE_AUDIT.md for all 32 entries and validation limits.

Alpha 1.2.0 - Animated Game Over screen. Death stops gameplay at 0 HP; dark backdrop fades in, GAME OVER drops down, then results/actions reveal after 1.2 seconds. Uses real score and earned-run Credits (not account balance/refunds). Retry, Character Select, Main Menu and View Scores load a fresh runtime through one-shot session navigation while retaining account progress/settings. Passive healing cannot revive defeated non-invincible actors. Keyboard/mouse actions are locked until results reveal and duplicate navigation is blocked. Tests: 176 files passed; game-over sequence/wiring, one-shot destinations and earned-Credits accounting covered.

Alpha 1.2.1 - Fix upgrade selection border/arrow synchronization by styling the single selected card only; keyboard focus also updates selection. Pause Quit and pop-out closure now abandon the run and load a fresh home runtime. No active-run checkpoints are saved; navigation stores only a fresh destination/kit/support selection. Permanent account data remains. Abandonment freezes gameplay while account flushing/navigation completes; blocked navigation storage still reloads to discard the run.

Hosting retention maintenance (game remains Alpha 1.2.1): user requested only the current deployed build remain stored. firebase.json postdeploy now runs tools/hosting-retention.cjs, removing superseded finalized versions only after successful deployment while protecting live/active preview versions and in-progress uploads. Current Hosting cleanup removed the remaining 2 old builds and retained 1 live build. Version/change history remains in the Memory Activity Log archive and these notes; no new gameplay release was created for this server-maintenance change.

Alpha 1.2.2 - Clean public root URL. Hosted login/session restoration enters an internal /play rewrite, and production game HTML sets an explicit /Game/ asset base before cleaning visible history to /. Root reload restores only login/guest session and opens a fresh run/home flow; no active-run checkpoint added. Legacy Game/movement and project URLs redirect to root. Live pop-outs open / and use named-window state to hide duplicate pop-out controls. No Development URL rewriting. Root bootstrap, session/guest/admin behavior, pop-outs, relative assets and HTTP routes tested; 180 test files passed. Hosting retention hook removes superseded release artifacts after successful publication.

Alpha 1.2.3 - Preserve original outlined Game Over button text on hover/selection; remove selected text darkening filter.

Alpha 1.2.4 - Shop and Game Over music. shop.mp3 covers the shop and its nested upgrades/armory; leaving returns to main.mp3. gameover.mp3 replaces stage music on defeat. Both honor music volume, mute, gesture activation, crossfade and pop-out suspension.

Alpha 1.2.5 - Updated default main.mp3; Secondary soundtrack now uses alt music/main.mp3 in the home menus. Shop and Game Over keep their dedicated tracks. Stage 4 - Drumbarka raid.mp3 remains unassigned for future use.

Alpha 1.2.6 - Cache-bust streamed music URLs by release version and require audio HTTP revalidation, so replaced main.mp3 is not served from stale browser cache. Build synchronizes music version automatically.

Alpha 1.2.7 - Shared button click sound uses SFX/SE_Appear_01a.ogg across login, shell and game menus, including dynamic buttons. Respects account/current volume, skips disabled/programmatic clicks, bounded reusable voices allow short overlaps without looping.

Alpha 1.3.0 - Added Sensei's Umbrella basic melee weapon (weight 2), supplied Long Umbrella art, continuous aimed short slashes and fading blade afterimages. Seven levels, MAX double slash/golden icon glow, standard Haste with ten-frame floor, Racer area scaling and enhancement damage split. Level 1 uses 60 frames; Level 2 48 frames; unspecified MAX reduction provisionally 30%. Connected level-up/File reward pool, Crafters, armory/disabling, persistent content ID and admin equip/level button in both runtimes. Stage 5 boss reward registered; no Stage 5 or EX skill invented.

Alpha 1.4.0 - Thread Spool Stat item (weight 4), Rena's Spool art fitted inside inventory corners. +100/200/300% pickup; Super +500% pickup and +15 percentage points EXP/Credits gain, additive with existing gain bonuses. Real pickup range and all shared stat panels agree. Unspooled achievement/content ID permanently unlocked at 600 active Plana seconds in a run. Added regular/Super File rewards, item upgrade pool, normal Crafter levels, armory disabling and repeat-click admin LV1-to-Super testing. No stale bonus remains after removal.

Alpha 1.5.0 - Receipt Bundle Utility item, weight 3, five ranks and Super, supplied art fitted inside corners. Unlock on first successful normal Crafter appearance, no use/win required. Enhancement Credit discounts 20/25/30/35/40% (Super 50%), rounded down; shared helper prepared for future enchantments. Exact supplied drop denominators and extra active-play timed Crafters; Super every 60 active seconds. Timers preserve map/upgrade progress, reset on removal, defer at ground cap/blocked placement, and never produce Golden Crafters. Added reward/Super File pools, armory, save ID and repeat-click admin levels/Super.

Alpha 1.6.0 - Certificate Scraps Stat item (weight 2), three levels +15/20/25 percentage points Crit only during starting-weapon EX cooldown (user-confirmed). Real combat, shared stat panel and conditional bottom-left buff icon agree; bonus ends on cooldown completion/removal. Too Good death hook and persistent unlock registered for future mastery-certificate item; living quits/invincible zero HP excluded. Mastery Certificate has art only, no item behavior invented. Added regular item rewards, armory/save/admin/Crafter integration, no unspecified Super form. Fixed shared level-up application to route every defined item choice, including previous Thread Spool/Receipt Bundle, instead of maintaining a stale prefix whitelist.

Alpha 1.6.1 - Standardize all current Special Attack-facing copy as EX Skills: Unlock EX Skills shop ability, Growth description, EX Skill Cooldown Reduction stat upgrade and casting lock message. Remove obsolete X-button activation wording in favor of drawing patterns. Existing special-attack and special-cooldown-reduction save IDs retained for account compatibility. Physical charge-up/windup animations remain distinct from cooldown timers.

Alpha 1.7.0 - Mastery Certificate Utility item (weight 3), five levels, permanent 5000-kill single-run unlock and live Too Good/Certificate Scraps death unlock. Adds 2 regular arrivals/sec per level with existing crowd limits; scheduled event/boss amounts unchanged. Actual strength 10/15/20/25/30% to HP/ATK/SPD, immediately on future spawns and untouched existing enemies, preserving prior buffs on already damaged enemies and developer 1HP underlying health. Intentionally incorrect supplied tooltips retained with red danger, green reward and yellow caution ink. Retroactive payout uses final rank and kills since first equip, stage multiplier only, once on death/confirmed Quit, not intermediate map transition. Added reward, Crafter, armory/save/admin paths; no unspecified Super form.

Alpha 1.8.0 - Cool Glasses default-unlocked single-level Stat item, weight 1, supplied Buff16 art fitted to inventory corners. Independent x1.3 weapon/EX damage multiplier and derived +10% Haste across all Haste-responsive weapons and shared stat display; no mutation of saved base stats, shop ranks, attack minima or Haste immunity. +30% incoming damage reduced by Special Pharmaceuticals (fully removed at MAX); applied once before shield/Chise resolution, not again to debt or HP drain. Added reward pool, armory/save/admin paths, no invented Super form.

Alpha 1.9.0 - Mysterious Health Goods default-unlocked Healing item (weight 3), 3 ranks and Super. 30% kill heal 2/4/6 HP; Super 8 HP +5% Max HP, both portions sharing the 12-frame proc cooldown as confirmed. Accepted enemy hits below15% HP AFTER resolution roll4% for20/25/30% Max HP heal (Super30%), independent of kill cooldown. Shields qualify, misses/negation/invulnerability/drain/debt do not; lethal hits and post-death kills never revive. Active-play per-player WeakMap timers avoid saved-stat contamination. Added real enemy-defeat and accepted-player-hit hooks, normal/Super File rewards, armory/save/Crafter/admin progression.

Alpha 1.10.0 - Soul Food of All default-unlocked single-level Healing item (weight1), Tonkotsu Ramen icon fitted inside corners. Shared healing amplifier doubles applicable skill/weapon/item amounts before whole-HP rounding and MaxHP cap. Covered Phrenapates, Repair Tuning, Heal Potion, Mysterious Health Goods and previously direct Super Helmet/Jacket heals. Shop Regeneration, MaxHP gains and explicit admin HP tools unaffected. No proc-chance/cooldown changes or revival introduced. Added rewards, armory/save/admin integration; no undefined Super form.

Alpha 1.11.0 - Subscriptions Stat item (weight3), Financial Statement art, three ranks. Live Credit balance>0 grants ATK30/40/50% and multiplicative DR10/18/25%; shared stat panel and conditional buff icon track the same live wallet. Active-play drain3 Credits/sec, no negative balance or unpaid catch-up. Pharmaceuticals mitigates loss at all ranks with accurate fractional carry; MAX negates it. Added normal reward/Crafter/armory/save/admin paths, no Super form. Normal unlock remains pending user's next prerequisite item; no Stage Mode objective invented.

Alpha 1.12.0 - Red Packets Stat item (weight2), five ranks and Super, Gift Certificate art. Adds20/40/60/80/100% (Super150%) only to Credit pickups, additive with shop Credit Gain before stage multiplier. Uses normal magnet flight from anywhere for coins, not EXP/notes; Luxery Tuning coin drops benefit. Files/Mastery/raw rewards/sales unaffected. Super every10 coin objects grants1% run ATK, retained after removal with stack HUD and no account stat writes. Completed-run unlock checks final wallet>=5000 once (wallet already contains earnings), on death or actual Stage Mode clear, not partial Endless checkpoint or living Quit. Bound Subscriptions Stage Mode prerequisite to equipped Red Packets.

Alpha 1.13.0 - Lemonade default Stat item (weight4), 3 ranks and Lemon Drink art. Flat MaxHP15/20/25 reconciles without drift or multiplicative shop-HP contamination; living current HP gains capacity delta only. +1% damage per complete6/5/4 actualMaxHP points for main weapon and every EX Skill, confirmed by user. Ordinary secondary weapons and passive Swipe excluded; main EX gets one bonus, stored/delayed EX helpers participate before original caps, nuclear poison inherits bonus. Shop/Racer/Hardcore/equip/removal and no-revival behavior tested; Racer's flat-HP hook also now honors Hardcore when clearing loadout. Added rewards, Crafter, armory/save/admin paths; no Super form invented.


Alpha 1.14.0 - USB item: three ranks, Super File reward, Plana 10-minute unlock, admin progression and armory entry. Explicit revive prompt precedes Game Over; cumulative charge usage survives in-run item replacement. Super revive ATK/SPD bonuses appear in shared stats. USB kills non-bosses through existing reward accounting; bosses protected. Added charge, unlock, healing, stats and dialog tests.


Alpha 1.15.0 - Analyzed Data: Type D-X item, weight 2, one rank. Exactly-three USB revive Stage Mode clear unlock. Added full-HP extra life behind USB priority, active-minute ATK growth/shared stat and buff displays, own-life-only ATK reset and one-time end-run earned-Credit penalty with Pharmaceuticals mitigation. Included admin equip, normal reward pool, armory, stable unlock registry and focused state/ledger tests. No Super defined.


Alpha 1.16.0 - Food and Food Delivery: implemented Handmade Roll Cake ground drops and 20% Max HP healing. Added independent 1/200 enemy food rolls, five-rank timed nearby deliveries and exact additive Food Drops Up denominator formula. Integrates Sports Drink food proc, Soul Food healing, pickup physics/rendering, shop rank changes, default unlock/save registry, armory and admin levels. No unprovided Super or recipe added.


Alpha 1.17.0 - Prophet Core: five ranks of all-EX cooldown reduction, Super45% plus one extra use during the first-use recharge (confirmed by user). Added personal-EX/Power of Skills persistent unlock, normal reward/admin/Crafter/armory integration and Super Files. Extra readiness is shared across drawing recognition, cast validation, HUD and admin tests. Timer continues unchanged after extra use; per-EX independent state, no banking, no failed-draw consumption, removal revokes extra. Multiplies with purchased shop EX cooldown reduction.


Alpha 1.17.1 - Roll Cake pickup visibility: cached two-pixel solid green alpha-silhouette outline; food renderer always uses zero rotation, including airborne scatter. Preserved existing non-food rotations and food healing/drop mechanics. Outline generated once per loaded sprite and reused each frame. Focused Food Delivery/Red Packets pickup tests passed.


Alpha 1.18.0 - Supply Boxes: weapon-targetable stationary breakables with cropped supplied sprite, 2-4-hit durability, 10-20s random500-1000px playable-area spawns, four-box cap and stage cleanup. Exact six-outcome loot table with EX/Tuning lock conversions; existing food/EXP/Credit pickups and guaranteed eligible Tuning drop. Recharge Booster outcomes remain reserved per user until next post. Added admin Spawn Supply Box control. Boxes bypass enemy AI/contact/1HP/Mastery/kill rewards and distance cleanup while retaining weapon hurtboxes.


Alpha 1.19.0 - Suger Cubes: added three Haste/SPD ranks and Super form, Plana10-minute unlock, rewards/Crafter/admin/armory/save registry. Snapshot-based20% pickup HP loss preserves later Lemonade/Racer gains. Pharmaceuticals mitigation, reduced-base Shop MaxHP scaling, removal/Super capacity restoration without healing, and Hardcore reconciliation are covered by focused tests. Pending Recharge Booster draft isolated under outputs/recharge-booster-draft; not shipped without its missing settings.


Alpha1.20.0 - Attache Case: Sensei defeat unlock, three movement-credit/SPD ranks, mitigated pickup loss, Super variant, catalog/registry/armory/Crafter/admin/Super Files. Distance hook records only resolved physical player movement and skips teleports/scene relocations; fractional distance/Credit carry preserves Credit Gain Up and stage bonuses without Red Packets. Pickup range and shared stats reflect penalty/Pharmaceuticals/Super. Added focused ledger/unlock/stat/pickup tests; updated two existing collision test harnesses to execute the movement recorder finally block. Pending Booster draft remains excluded.


Alpha1.21.0 - Opera Glass: added five EXP ranks and40% Super, post-acquisition level counter/HUD and0.3% per-level additive weapon damage. Decked Out/LV50 permanent unlock, reward/Crafter/admin/armory/registry/Super Files. No retroactive levels; item upgrades preserve count.999 cap is on display. Rainbow EXP type is not implemented; proposed Super2x multiplier reserved, no existing report rarity altered while awaiting definition. Corrected tiny floating-point EXP floor errors.

## Alpha 1.22.0 - Achievements list
- Added General and Character Specific achievement pages based on 26 existing equipment unlock objectives, including temporary criteria.
- Locked names/icons remain unknown while requirements and equipment rewards stay visible. Earned rows show titles and checkmarks; totals reflect recorded account progress, not the developer equipment bypass.
- Added category arrows, keyboard navigation, scrolling, nested Back behavior and transparent bitmap text with yellow titles. No fabricated coin rewards or future achievements were added.
- Reused armory icon crops and rotations. Reaching LV 50 now records Decked Out even on developer accounts.
- Validation: 201 regression test files passed; both runtime module graphs linked (193 modules). Inspected a headless Chrome render of locked/completed rows.

## Alpha 1.23.0 - Mustache Ointment
- Healing item, weight 4, three ranks: +10/+20/+30 Max HP and recovery of 80%/90%/100% of enemy-hit HP damage. Recovery accumulates across hits; every three seconds it heals up to 10% Max HP, capped by remaining recovery (minimum one HP).
- Shield-only hits, misses and passive drains do not start recovery. Uses shared healing amplification; no Super form was defined. Recovery resets with a fresh run.
- Unlock: die strictly after 10:00 in Stage or Endless Mode. Added persistent account ID, rewards/upgrade eligibility, Crafter compatibility, admin equip/level button, armory and automatic achievement row.
- Icon: Mustache Shampoo.png, explicitly approved by the user; tight transparent crop preserved.
- Flat HP reconciles with item removal, shop HP ranks, Hardcore toggling and Sugar Cubes pickup-time snapshots.
- Validation: 202 test files checked; updated admin count and rebuilt source/artifact version resolved both initial failures. Focused reruns passed. Both runtime graphs link (194 modules); all 3692 asset references validated. Recovery persists across stage transitions.

## Alpha 1.24.0 - JTF Armband
- Added Utility item (weight 2), three normal ranks and Super form, using JTF Armband.png with a tight transparent crop.
- Normal: 25% damage reduction, -10% SPD, 50%/60%/70% retaliation for 200%/250%/300% of player ATK. Super: 30% damage reduction, no SPD penalty, 75% retaliation for 300% ATK against the attacker and targets within 60px of it.
- Connected attacker identity through contact, boss projectiles and boss areas. Counter range is unrestricted; shared damage/kill handling applies normally.
- Special Pharmaceuticals scales/removes the SPD penalty. Corrected negative SPD bonuses being clamped away in the movement multiplier.
- Student Council Order! records 500 actual HP damage in one run, including delayed Chise damage; shields/passive drains excluded. Account unlock and achievement persist; damage total resets per run.
- Integrated normal upgrades/Crafters, Super Files, admin equip progression, armory, bitmap descriptions and save schema.
- Validation: 203 regression test files passed; dedicated real damage pipeline verifies ATK-based ranged retaliation, normal/Super reduction, SPD/Pharma and delayed HP loss tracking. Both runtime graphs link (195 modules).

## Alpha 1.25.0 - Mint Choco Parfait
- Added Stat item, weight 2, five normal ranks (+10/20/30/40/50 percentage points of critical damage) and Super (+50% critical damage, every tenth eligible successful hit guaranteed critical).
- Normal form multiplies all EX cooldowns by 1.25. Special Pharmaceuticals scales/removes the penalty; Super has none. Cooldown changes retain seconds already recharged, including reopening an already-ready gauge for the extra required time.
- Super counts accepted hits after miss resolution, preserves existing critical/supercritical damage, and excludes explicitly noncritical attacks and visual-only secondary copies. Counts reset with the run.
- Very Minty unlock: clear a stage as Plana (temporary character condition), with permanent account flags and an achievement row.
- Added normal upgrade/Crafter eligibility, Super Files, progressive admin equip, armory, save schema and transparent cropped icon.
- Validation: all 204 regression test files passed; both runtime graphs linked (196 modules). Focused tests verify five crit ranks, Plana-only unlock, penalty reconciliation, Pharma/Super transitions, missed-hit exclusion, existing-crit preservation and run reset.

## Alpha 1.26.0 - Bandana Devil Hat
- Added Stat item (weight 2), three ranks, Event 46 - Bandana.png icon with a tight transparent crop.
- Successful EX use starts/refreshes a 25/35/45-second buff: Ranged and Multishot weapon damage multiplies by 1.3. Melee and item-only damage excluded. Buff ticks with paused gameplay cooldowns and appears in the existing bottom-left buff HUD.
- Completed missing Ranged/Multishot metadata on Supernova, Luminous Nova, The Princess and the Key and Protocol SUPERNOVA.
- Unlocks permanently from a single hit displaying at least 1,000 damage; overkill counts, separate hits and targets do not combine.
- Connected normal upgrades/Crafter eligibility, admin rank progression, armory, save schema and automatic achievement listing. No Super form was specified or added.
- Validation: all 205 regression test files passed; both runtime graphs link (197 modules). Focused tests check non-aggregated single-hit unlock, overkill, all rank durations, eligible damage, exclusions, refresh/expiry, HUD and run reset.

## Alpha 1.26.1 - Bandana name
- Renamed visible Bandana Devil Hat text to Bandana in the item catalog, buff tooltip and admin equip button. Permanent item/unlock ID remains bandana-devil-hat to preserve account saves. Focused item and admin checks passed.

## Alpha 1.27.0 - Crafter's Glass Panels
- Added Utility item (weight 1), three ranks, using Glass Fragment.png with transparent cropped artwork.
- Regular Crafters snapshot one/two uses at spawn; only drops spawned while the item is equipped gain the second use. Golden Crafters remain single-use. Existing drops are unchanged by acquisition/removal.
- Each action consumes one use (including failed enhancements), closes to gameplay, and preserves the existing full-separation + 1.5-second reentry guard. Cancellation does not consume uses.
- Enhancement flat damage becomes 2/2.5/3 per rank according to item level, retroactively recalculated for all existing weapon enhancements and split across primary projectile count after level/base bonuses. Crafter enhancement descriptions show the active value.
- Please Don't Fail achievement unlocks the item on one successful weapon enhancement, not a failed attempt. Added normal upgrade/Crafter, admin, armory and persistent account/achievement integration.
- Validation: 206 test files checked; one test-loader re-export stripping issue was corrected and that test rerun passed. All behavior/regression checks passed; both 197-module runtime graphs link.

## Alpha 1.28.0 - Summer Sunglasses
- Added Stat item, weight 2, three ranks: +10/+20/+30 critical chance to Ranged and Multishot weapons. Uses Summer Sunglasses.png with cropped transparent artwork.
- Each qualifying critical hit independently applies 500% of that hit's noncritical weapon damage over five one-second ticks. User explicitly chose separate stacking. Ticks are noncritical secondary damage and cannot recursively proc crit effects; a next-tick heap avoids scanning all stacks each frame.
- Preserved resolved noncritical damage metadata through eligible weapon hits, including own critical modifiers, and supplied missing weapon IDs on gun/Synnergy/beam damage paths so weapon-specific item bonuses classify them correctly.
- Shades Galore unlocks during the run at ten active minutes as Plana, regardless of eventual win/loss. Added account/achievement flags, normal upgrades/Crafter eligibility, admin progression and armory.
- Validation: all 207 test files passed, including exact stacked totals, distinct stack timing, crit thresholds, paused unlock timer and reset/exclusion cases. Both runtime graphs link at 198 modules.

## Alpha 1.29.0 - Yuuka's Headband
- Added Stat item, weight 3, three ranks, using Event 41 - Hairband.png with cropped transparent artwork.
- Adds +20/+30/+40 percentage points of SPD; shared pause/Crafter/level-up stat displays include the bonus. Stacks additively with existing SPD bonuses and penalties without mutating base stats.
- Melee weapon damage multiplies by 1.05/1.10/1.15. Ranged/Multishot weapons and item-only attacks excluded. Plana's starter umbrella is explicitly Melee, including legacy objects lacking type metadata.
- Pajama Party unlocks during a run at ten active minutes as Plana (temporary character criterion), regardless of eventual win/loss.
- Integrated normal upgrades/Crafters, admin equip progression, armory and persistent account/achievement flags. No Super form was specified.
- Validation: all 208 regression test files passed. Focused tests cover three ranks, actual SPD/stat display, Melee damage and ranged/Multishot exclusions, JTF stacking/removal and Plana-only active-survival unlock. Both runtime graphs link (198 modules).

## Alpha 1.30.0 - Golden Wristband
- Added Stat item (weight 2), three ranks, using Water Park Wristband.png with transparent cropped artwork.
- Grants 1% of current level's EXP requirement every two seconds. While at full HP, rate increases by one percentage point before granting EXP, capped at 2/3/4%; thus the first full-HP tick grants 2%.
- Actual HP damage resets the rate to 1% without resetting the two-second tick cadence. Shield-only hits/misses and passive HP drains do not reset it. Timers stop with gameplay/death; removing/reacquiring restarts the item rate.
- EXP grants use existing Shop/Opera Glass/Super Thread Spool bonuses. Added opt-in fractional EXP to avoid losing small early-level ticks, with threshold tolerance for mixed fractional progress and normal pickups.
- No Touchy unlocks during a run after five continuous active minutes without HP damage, independently of owning the item. Damage resets that streak; fresh runs reset all state. Added account/achievement flags, normal upgrades/Crafters, admin progression and armory.
- Validation: all 209 regression test files passed; focused tests include full-HP ramp/caps, HP/shield reset distinction, Opera multipliers, fractional grants/thresholds, removal/death and damage-free unlock. Both runtime graphs link (199 modules).

## Alpha 1.31.0 - Mooncakes and Haste Stat Up
- Added Stat item, weight 2, three ranks: +40/+50/+60 Haste, 0.75x outgoing attack damage, and 10% chance for a weapon hit to deal a second 33% resolved-damage hit. Uses Event 39 - Mooncake.png with cropped transparent art.
- Special Pharmaceuticals scales/removes the damage penalty; Haste remains. Repeats preserve the original display style without another critical roll, penalty application or recursive repeat chain. Existing Haste immunity/minimum intervals remain effective.
- User approved Haste Stat Up at +5% per pick. This run-only derived bonus occupies no inventory slot, leaves saved admin/shop baselines unchanged and is excluded from Gacha Files.
- Yum~ unlocks on ten successful Haste Stat Up selections in one run. Shop ranks, manual edits and failed selections do not count. Run reset clears progress and run-only Haste; permanent unlocks remain.
- Integrated Haste displays, normal item upgrades/Crafters, admin progression, armory and account/achievement flags. No Super form was specified.
- Validation: all 210 regression test files passed; focused tests verify Haste ranks, penalty/Pharma, repeat chance/damage/no recursion and real level-up unlocks. Both runtime graphs link (200 modules).

## Alpha 1.32.0 - Complete run Stat Up choices
- Added all six weighted level-up Stat options: Max HP +10% (weight 2), ATK +8% (3), SPD +12% (4), CRIT +3% (3), Pick Up Range +20% (4), Haste +5% (2).
- Stat choices have an orange side accent, consume no weapon/item slot and stay excluded from File rewards. The existing weighted selection/hold/eliminate behavior uses their exact weights.
- Bonuses are separate run-only fields, applied to actual damage, crit chance, movement, pickup attraction, Haste and shared stat displays. They do not alter saved admin or purchased Shop baselines.
- Max HP picks add 10% of character base HP each, without healing. HP reconciles with Shop ranks, Sugar Cubes pickup-time penalties, Pharma and Hardcore. Reset also clears HP capacity and Sugar snapshot contributions.
- Haste picks retain their stat-haste ID and still count toward Mooncakes' Yum~ unlock. Bonuses persist through stage changes and reset with the run.
- Validation: all 211 regression test files passed; focused tests verify amounts/weights, live effects/displays, exclusions, Shop stacking, Sugar/Pharma, Hardcore and reset. Both runtime graphs link (200 modules).

## Alpha 1.32.1 - Buff HUD timers
- Moved buff HUD to bottom-right. Timed effects show yellow transparent bitmap seconds beneath their icons; stack counters remain top-right and can coexist with duration text.
- Connected Bandana, Phrenapates/Celestia, Luminous Nova/Synnergy EX buffs, Sports Drink food and support effect durations. Timers reuse artwork and update only when displayed seconds change.
- Focused HUD and both EX effect tests passed.
- Also exposed Squeeky Clean and Bad Cooking EX buff durations and Certificate Scraps' remaining qualifying cooldown. Their existing gameplay clocks remain authoritative.

## Alpha 1.32.2 - Startup character registry fix
- Corrected Mooncakes and Bandana reset callbacks in both runtimes to return Object.values(characters), matching iterable reset APIs. Passing the keyed object caused the loading-screen startup failure.
- Added regression coverage executing the actual runtime callback expressions against keyed character registries, including HP/Haste/buff resets. Focused item/HUD tests passed.

## Alpha 1.32.3 - Restore bottom-left buff layout
- Restored bottom-left, left-to-right buff placement. Centered stack numbers horizontally over their icons; retained centered yellow timers beneath icons and newly supported item/skill buffs. No gameplay changes. HUD tests passed.

## Alpha 1.32.4 - Retry without login/loading detour
- Retry now replaces the document directly via /play on hosted builds (preview entry and seed selection preserved locally), avoiding the clean-root login/project routing detour. The game route still performs its normal authentication checks.
- Captures a one-shot, tab-local last-frame handoff for Retry. The loading component retains this frame until initialization completes, without showing the initial login/progress screen. First launch keeps the normal loader; expired handoffs are ignored and initialization errors retain a visible Reload recovery.
- Preserves the existing fresh document/run reset and new seed behavior rather than risking carryover of enemies, timers, inventory, buffs or score. Permanent account state still flushes before navigation, and the existing fresh-run destination selects the same kit/support.
- Focused Game Over/warm retry/cold loader tests passed; both runtime graphs linked (200 modules).

## Alpha 1.32.5 - Buff stack alignment
- Restored stack counts to the top-right corner of buff icons. Timers remain centered beneath icons; bottom-left HUD placement is unchanged. Focused HUD checks passed.

## Alpha 1.32.6 - Cold Tuning icon
- Switched Cold Tuning from Wooden Doll - Nagusa.png to Wooden Doll - Renge.png in sprites/icons. Asset files and gameplay remain intact.

## Alpha 1.33.0 - Magusa Figuring
- Added weight-3, three-rank Magusa Figuring using Wooden Doll - Nagusa.png (now in sprites/items). Character Skill and EX damage gains 33/66/100% plus 1% per current player level; Celestia copies also gain the item bonus without recursive skill triggers.
- Skill Issue unlock: clear any stage with no Character Skills. Added persistent IDs, achievement row, armory, level-up/Crafter rewards and admin equip progression.

## Alpha 1.33.1 - Nagusa name correction
- Corrected displayed item/admin name to Nagusa Figuring; preserved published save IDs.

## Alpha 1.34.0 - Ninja Earrings
- Added three-rank Stat item with Ninja Earrings.png. Weight 3, as confirmed by the user.
- Tuning Part drop chance multiplied by 1.3; existing guaranteed drops remain guaranteed. Each newly spawned part counts once across the run, including drops before equipping; Finish re-drops do not count again.
- Per drop: Crit +0.5/0.75/1%, Haste +1/1.5/2%. Shared combat/stats and bottom-left stack icon update with count and item level. Stage cleanup preserves run counters; fresh runs start at zero.
- Part Hunter permanently unlocks the item after ten successful Tuning Part sales in one run. Added armory, persistent IDs, admin and upgrade/Crafter progression.
- Validated 12 focused regression files including actual Sell/Finish flows.

## Alpha 2.0.0 - Item lineup complete
- User confirmed Ninja Earrings was the final item and requested the major 2.0.0 milestone release. Promoted the completed current build without gameplay changes.

## Alpha 2.0.1 - Quit navigation handoff
- Reused Retry direct-game route and frozen-frame handoff for quitting to home and other end-run destinations. Skips login/full loading screen while keeping fresh run teardown and permanent account-save flush. Applied to both movement runtimes.

## Alpha 2.0.2 - Automatic revives and tooltip removal
- Removed the bottom in-game EX status tooltip; developer-panel diagnostics remain.
- Removed the revival confirmation menu. USB and Analyzed Data automatically consume a life on defeat, USB first, retaining their healing, enemy-clear, bonuses and penalties. Game Over appears only after lives are exhausted. Applied to both movement runtimes.
- Automatic death-gate, USB, Analyzed Data, skill casting and Game Over regressions passed.

## Alpha 2.1.0 - Corporation Pin
- Added three-rank, weight-3 Corporation Pin using Hot Spring Towel.png; armory, admin equip, upgrades/Crafters and permanent IDs included.
- Weapon size bonus = floor(max(0, displayed Pick Up Range bonus) / 40) * 2/2.5/3 percent. Additive with Racer Pass and the existing size bonus family; preserves other multiplicative area scaling.
- Centralized pickup bonuses so weapon size, real pickup attraction and the stat panel agree, including Thread Spool, Racer Pass, shop/run stats and Attache Case/Pharmaceuticals penalties.
- Big Hoarder unlocks permanently during an active run upon reaching +500% pickup range, regardless of eventual win/loss. Super Thread Spool can satisfy it immediately.

## Alpha 2.2.0 - Mustache Wall
- Added MAX Mustache Medal + MAX Cheering Balloons Golden Crafter recipe, LV 1 enhancement-only Melee Synnergy, armory entry and automatically generated admin equip button. Ingredients stay excluded from level-up rewards while fused.
- Four permanent inflatable mustache walls form an aim-rotated box: 200% damage/area, 0.5s per-target cooldown per wall, 0.25s knockback at speed 16, 1.2x Flat size/damage. Haste cannot create gaps or duplicate walls.
- Each wall has 10% projectile erasure with a one-second cooldown after success or failure. All four boss owner types and explicitly protected attacks are immune. Added a procedural gold mustache icon, both runtime hooks, cleanup and Bad Cooking aura support.

## Alpha 2.3.0 - Mustache Wall EX and Synnergy glow
- Replaced procedural inventory icon with mustache wall.png. All regular Synnergy icons except legacy Princess and Key now use pink-purple glow; Super Synnergy behavior remains unchanged.
- Added mustache-outline EX recognition with scaled, reversed and rough drawing tolerance, routing/admin casting, shared cooldown and pause-menu pattern/description.
- EX launches 12 mustaches for 12 seconds, bouncing off viewport edges, using normal Mustache Wall damage on all targets (user confirmed), inherited knockback/Flat bonuses and EX damage modifiers. Four normal walls remain; reset/removal clears the effect and bottom-left timer.

## Alpha 2.3.1 - Nora Development entry
- Nora Development link now prompts for the requested local tools password, opens Development directly and retains a tab-session grant bound to the authenticated Nora UID. No account switching.
- Development guard accepts the primary developer or a valid Nora session grant; other accounts and guests stay excluded. Firebase roles and data permissions unchanged.

## Alpha 2.3.2 - Development workspace landing fix
- Fixed blank /Development directory page: explicit /Development/ base keeps scripts/CSS in the correct directory when Firebase removes the trailing slash.
- Development buttons for both primary and password-unlocked Nora now open the full movement preview/admin workspace directly. Legacy directory/hub URLs check access and redirect to that same workspace.

## Alpha 2.3.3 - Cherino mustache colors
- Changed normal and EX in-game mustaches to white with soft gray shading. Removed purple glow from the in-game rendering; pink-purple glow remains on the weapon icon only.

## Alpha 2.4.0 - Full House
- Added MAX Student Handbook + MAX Throwing Cards Golden Crafter Synnergy, Shop Card.png icon and pink-purple icon glow. LV1 enhancement-only weapon; ingredients leave reward pools while owned. Armory/admin equip supported.
- Permanent inner ring of six books (50% damage, 40-frame hit cooldown, 150% size, speed 8) and outer ring of two cards (125% damage, 20-frame hit cooldown, 200% size, speed 10). Circular sprite hitboxes, inherited sprite rendering/afterimages, eight-way flat bonus splitting and Haste immunity.
- Racer Pass/shared area scales sprite size and orbit radii. Card tags enable Phrenapates kill healing for the entire Synnergy. Both runtimes include pause/reset/load/autoattack/aura integration. No EX Skill invented.

## Alpha 2.4.1 - Full House handbook rings
- Split the six handbooks into two three-book rings, both spinning in the same direction. Inner orbit is 15% smaller than the second; cards remain farther out. Preserved eight-projectile bonus splitting and existing damage/cooldowns.

## Alpha 2.4.2 - Full House reference spacing
- Reverted two handbook rings per user correction: restored one ring of six books and one outer ring of two cards.
- Matched the supplied positioning reference with wider orbits: handbooks 180px, cards 300px before area modifiers. Preserved sprite sizes, clockwise direction, world projectile speeds and damage rules.

## Alpha 2.4.3 - Longer Full House afterimages
- Handbook afterimages now last one second. Card trail lifetime scales with orbital radius and speed to cover 225 degrees, leaving visible fading afterimages past the requested half orbit even with area modifiers.
- Denser bounded trail histories retain the 0.05s sample cadence. Cards shrink less sharply and fade gradually; projectile art, hitboxes and damage unchanged.

## Pending - True Infinite Student Handbooks
- Recorded Full House + MAX/Super Mint Choco Parfait concept, Book Band.png icon, Arius/Millennium/Abydos rings with alternating directions, retained max Mint Crit Damage and +20% weapon-only Crit Rate.
- User will provide combat stats and sprite filenames. Kept outside active crafting/armory/admin catalogs; no placeholder stats, gameplay change or release.

## Alpha 2.5.0 - True Infinite Student Handbooks
- Activated Full House + MAX/Super Mint Choco Parfait Super Synnergy with Book Band.png icon, Golden Hammer/one-per-run rules and automatic armory/admin listing. Consumed equipment stays out of upgrade pools.
- Eighteen permanent handbooks: six grey Arius books clockwise, six recolored blue Millennium books counterclockwise and six maroon Abydos books clockwise. One-time luminance/alpha-preserving recolor caches; inherited circular hitboxes and fading trails.
- All books use115% damage,40-frame hit cooldown,150% area,speed8; minimum cycle110frames/Haste immunity and custom eight-way enhancement/Growth splitting. Racer/shared size scales rings.
- Retains +50% global Crit Damage without the cooldown penalty; +20% weapon-only Crit Rate. Super Mint ingredient records and preserves every tenth eligible hit as a guaranteed crit. Normal Mint does not grant that extra effect.

## Alpha 2.5.1 - Development return and Exit behavior
- Added Development-only Return to normal game button, flushing account state and returning through warm navigation to the normal home screen.
- Quit/home from Development also opens the normal game shell. Retry remains in the current Development runtime.
- Exit game preview now restores the developer layout and shows its home menu immediately instead of leaving an active resized game view requiring Esc. Both movement runtimes updated.

## Alpha 2.5.2 - Remove stretched Quit handoff frame
- User screenshot identified the canvas-only warm-navigation image covering the normal home page at viewport scale. Quit/home now writes no captured arena frame; Retry retains its original handoff.
- After account access is confirmed, warm home reveals the real home DOM in the normal shell before arena assets finish, removes the blocking handoff screen and enables menu interaction on readiness automatically. No Esc required to dismiss an arena snapshot. Failure messages remain visible if startup fails.
- Added regression proving no canvas capture/image for home, account gating, early real-menu visibility, automatic readiness and both runtime hooks. Browser inspection host was unavailable; validation used deterministic handoff/DOM tests and live file checks.

## Alpha 2.6.0 - Follow the School Rules!
- Outer Infinite Handbook rings grow progressively larger. Added vertical rectangle with centered circle casting pattern and EX menu/admin integration.
- EX quadruples book damage, prevents misses without forcing critical hits, and adds a larger fourth counter-rotating ring until 200 enemies are defeated by the player. Remaining defeats appear as buff stacks; stage transitions preserve the counter.
- Drawing recognition checks rectangular corners and central circle to distinguish this pattern from Orbital Compass while allowing rough mouse strokes.

## Alpha 2.6.1 - School Rules defeat cutoff
- Reduced Follow the School Rules! from 200 to 100 player defeats. Updated buff starting count, both EX descriptions and cutoff/stage-transition tests.

## Alpha 2.7.0 - Red Winter Maids
- Added Mustache Medal + Maid Force MAX-pair Synnergy, Red_Winter_Icon.png, existing pink-purple icon glow, armory/save/admin registration and both runtime integrations.
- Forward three-slash fans every 5 frames and rear plasma shots every 3 frames during half-second volleys. Volley interval 60 frames, minimum 20 at 200% Haste; per-shot gaps unaffected. Damage 130%/110%, hit limits 10/5, half-second hit cooldown/lifetime, area 150%/125%, speed 15, six-way enhancement/Growth split.
- Soviet Cleanliness lasts 10 seconds: rear plasma can spread to nearby enemies, slashes erase non-boss projectiles through the existing exclusion/cooldown system and knock back non-boss targets. Uses the shared luminous plasma renderer.
- Added circle + overlapping triangles EX pattern with structural validation, rough-drawing tolerance, pause description and admin test casting. Existing catalog order retained.

## Alpha 2.7.1 - Red Winter plasma color
- Red Winter Maids rear bullets and EX spreading descendants now use red plasma, including bloom and tail through the shared renderer.

## Alpha 2.8.0 - Its actually a bomb!
- Added Luminous Nova + Bean Bag Bomb MAX-pair Synnergy, Event 06 - Buff 6.png icon with existing purple Synergy glow, save/armory/admin integration and both movement runtimes.
- Five random arcing bombs per 45-frame volley, staggered every 5 frames. Minimum 20 frames at 125% Haste, one-second impact travel, 240% damage, infinite AoE targets, 20-frame hit-cooldown metadata, 200% area and five-way damage bonus splitting.
- Nuclear Armageddon casts five giant nukes distributed around the visible map. Impacts deal 10x weapon damage, expanding shockwaves 5x. EX kills leave ground radiation dealing 2x every second for 15 seconds, confirmed by user. Radiation renders beneath actors.
- Extracted existing Bean Bag bomb/shockwave drawing into shared helpers, preserving its original effects. Added radiation trefoil drawing recognition, EX menu and admin test casting.
- Validation: exact salvo timing/Haste floor, direct/wave/radiation damage, fifteen radiation ticks and cleanup, actual ingredient fusion, shared drawing execution and existing Nuclear Bean Bag tests. All 92 drawing safety cases across 23 skills passed.

## Alpha 2.9.0 - Destroyer of Taste
- Added Bad Cooking + Saint Predator MAX-pair Synnergy, Rocket Firework.png, purple Synergy icon glow, armory/save/admin integration and both runtimes.
- Independent two-second bubbles deal 100% damage every 40 frames. Each bubble fires six missiles every 8 frames, unaffected by Haste. Bubble casts have a 120-frame base interval, minimum 10 at 1100% Haste. Rain deals 120%, pierces five targets with a 30-frame hit cooldown, lasts 40 frames and travels at speed 30. Shared area 130%, six-way bonus splitting.
- Bubbles slow enemies by 30% while inside, confirmed by user; missiles do not slow. Added strongest-only area slow group for this and the future Handbook/Splash Synnergy, composing by minimum speed multiplier rather than stacking.
- Its... something alright... uses the provided simple skull outline/two eyes. The EX covers the current visible play area and rains missiles for ten seconds, with EX bubble/missile damage multiplied by four. Buff timer and EX menu/admin casting included.
- Extracted Saint Predator missile drawing into a shared helper without changing its appearance. Bubble visuals draw once for overlapping fields to avoid excessive overdraw.
- Validation: timing and overlap, Haste floor, separate damage/hit limits, area slow expiry/nonstacking, EX coverage/fourfold damage/ten-second cutoff, fusion, shared rendering and both runtime hooks; all 96 drawing safety cases across 24 skills passed.

## Alpha 2.10.0 - Seaside Chaos
- Added Throwing Cards + Time to Surf MAX-pair Synnergy, Shell.png icon and falling artwork, existing purple Synergy glow, save/armory/admin integration and both runtimes.
- Aimed 250% board sweep every 90 frames; lasts 40 frames with 30-frame hit cooldown, no target limit, 150% area. Board crit damage gets an additive 150 percentage points (3x total without other bonuses). Accepted board hits have a 40% chance to drop one shell: 75% damage, speed 15, lifetime 60 frames, five-target limit and 30-frame hit cooldown. Shells use the standard crit modifier and do not increase bonus splitting.
- Whats Surfing lasts 13 seconds. Shell procs become falling surfboards dealing 2x main board damage and retaining the board crit bonus. Buff timer, EX menu and admin casting included.
- User chose three nested circles plus a vertical line to avoid the existing Boundy Bloons pattern. Recognition requires the line and rejects partial two-circle/line drawings as Orbital Compass. Three circles alone remain the existing Boundy Bloons symbol.
- Validation: damage/crit stacking, exact 40% proc threshold, aim/cadence/Haste, sprite radius/piercing, no recursive procs or extra split count, 13-second EX and cleanup, actual fusion, shared artwork and both runtime hooks.

## Alpha 2.10.1 - Seaside Chaos icon
- Replaced the Seaside Chaos icon with Event 58 - Seashell.png across recipe-driven inventory/armory/admin views and EX menu. Removed the old shell-specific crop. Falling shells retain Shell.png.

## Alpha 2.11.0 - Koyuki Ball
- Added Maid Force + Cheering Balloons MAX-pair Synnergy, Koyuki Ball.png, purple icon glow, shared circular icon cutout, save/armory/admin/EX menu and both runtimes.
- Stationary ten-second balls spawn every 11 seconds, minimum 5 seconds with Haste. Fixed one-second Maid Force pulses expand over 35 frames, deal 300% damage, and have independent hit records. Rolling balls deal 400% every 30 frames with unlimited targets. Both use seven-frame/speed-five knockback.
- Contact kicks at speed 5, with gradual deceleration and screen-edge bouncing; each ball's half-second kick cooldown limits +1-second duration extensions. Invalid map positions queue replacements after half a second. Character size grades add 0-80% to ball area without affecting pulses.
- KOYUKI! happy-face pattern summons six balls: triple size, triple ball/pulse damage and 100-second base duration (10x normal), still extendable by kicking. Rendering clips the sprite circle to remove its white outside corners.
- Validation: pulse/rolling damage and knockback, kick physics/cooldown/extensions, character size/pulse independence, Haste floor, replacement, six EX balls/100-second duration/triple damage, rendering, fusion/runtime hooks, existing icons/HUD and all 104 drawing cases across 26 skills.

## Alpha 2.12.0 - One Hundred Ghost Tales
- Added Maid Force + Bad Cooking MAX-pair Synnergy, Kurokage_Trophy_C1.png, existing purple icon glow, armory/save/admin equip and both movement runtimes. No EX defined yet.
- World-anchored vortices spawn beneath the closest target within 180px (clamped to range for farther targets), last four seconds, deal 280% damage every 20 frames to unlimited targets, and use 350% area. Base interval 390 frames, minimum 120 at 225% Haste.
- Vortices refresh a 30% strongest-only area slow, confirmed by user. Player-owned kills from any weapon inside an active vortex roll a 30% chance to heal a random integer up to 5% Max HP through the shared healing API. Overlapping vortices roll once per defeat.
- Ground rendering uses a soft purple vortex with rotating spectral arms beneath actors. Racer Pass scales its area. Removal/reset stops healing; dispose removes the defeat listener.
- Validation: damage/tick timing/lifetime, Haste floor, nonstacking slow/expiry, target range/area, heal chance/max/cap/source/overlap/cleanup, actual fusion, ground drawing and both runtime hooks.

## Alpha 2.13.0 - Fox's wraith
- Added One Hundred Ghost Tales EX skill Fox's wraith, using the supplied three-petal motif. Supports separate petals or one continuous joined drawing, reverse direction/order and rough mouse input. EX menu and admin casting added to both runtimes.
- Cast grants damage immunity, captures visible enemies including bosses and new arrivals, and pulls their sprite hurtbox centers to the player's center over three seconds. EX control holds enemy AI/contact while existing animation updates continue.
- After three seconds, captured targets receive one unavoidable 10x weapon-damage blast. Survivors are thrown in randomized directions to visible field edges over 0.6 seconds, then Flattened for ten seconds. The final slam fully heals the player and removes immunity/control flags.
- A screen-wide vortex and outward shock ring accompany the effect. Reset, removal and recast release control/protection without granting the completion heal. Other immunity sources remain independent.
- Validation: actual player damage immunity, body-center pull/new arrivals/boss immunity bypass, exact blast timing/damage, random edge positions, flatten/full-heal order, pause/removal/cancel cleanup, rendering, base vortex/support/deferred-damage regressions and all 108 drawing cases across 27 skills.

## Alpha 2.14.0 - Elite Cooking
- Added Molotov Cocktail + Bad Cooking MAX-pair Synnergy, Event 52 - Garlic Oil Ramen.png icon/projectile per user, purple icon glow, save/armory/admin/pause/EX and both runtimes.
- Throws to random screen locations at speed10, up to70-frame flight, every35 frames with a10-frame minimum at250% Haste. Pools last five seconds, deal65% damage every30 frames to unlimited targets, and stack with independent pool-age hit clocks. No Molotov fire, slowing or Bad Cooking knockback.
- Projectile area90%, pool area200%; Racer/shared area affects both. Per-weapon Size enchantments affect airborne artwork/radius only. Damage bonus splitting fixed at six.
- TASTE MY COOKING! multiplies throwing rate by10 for five seconds, after applying the normal Haste floor; preserves fractional cooldown progress and restores normal timing at expiry. Cast pattern is a cross inside a bucket outline.
- Cached the miasma texture once; ground rendering uses the existing purple field look with rising particles and offscreen culling.
- Validation: pool timing/damage/overlap/expiry, no knockback, base/Haste/EX timing, enchant/Racer isolation, six-way split, cached rendering, supplied artwork, actual fusion and both runtime integrations.

## Alpha 2.14.1 - Koyuki smile line eyes
- KOYUKI! casting reference and both EX menu previews use two short vertical lines for the eyes instead of circles. Recognition retains rough-drawing tolerance.

## Alpha 2.15.0 - Actually Good Cooking and Curry for All
- Added the third Super Synnergy: Elite Cooking + MAX/Super Food Delivery at a Golden Crafter with the run's Golden Hammer. Consumes the item, frees its slot and blocks ingredient/item reacquisition. Uses Event 31 - Curry 3.png; admin equip/EX and armory/save/runtime integration included.
- Green fields deal80% damage every25 frames, last five seconds, use175% area and independently heal3 HP every second while the player is inside. Healing stacks across fields, uses shared healing amplification (Soul Food), and triggers Sports Drink food consumption each tick, even at full HP. Haste never changes the per-field healing clock.
- Airborne food deals80%, unlimited targets with30-frame cooldown,90% area, speed9 and400px landing range. Pools retain six-way enhancement splitting; airborne damage uses one. Food art has the same cached solid green silhouette as roll-cake pickups.
- Flat Max HP bonus uses100 per the main description/notes (one supplied description line listed50). Tracked separately from base/shop HP; tested with removal, Hardcore and Sugar Cubes pickup order.
- Curry for All: circle with a squiggly line touching both sides. Creates one screen-wide field for ten seconds with doubled damage and healing (6 HP/sec before bonuses). Normal throws/fields remain independent. This replaces the inherited EX after the user's clarification.
- Extended the cooking engine without changing Elite Cooking behavior. Cached green field rendering and outlined food art. Validation covers combat/food healing/stacking/HP modifiers/fusion/one-Super limit and all116 drawing cases across29 skills.

## Alpha 2.15.1 - Stronger Fresh Aroma visibility and EX throws
- Darkened Actually Good Cooking's green field and slightly increased its opacity/rim contrast for ground visibility.
- Curry for All now multiplies normal food throwing rate by4 for its ten-second duration. Fractional cooldown progress is preserved when entering/leaving the EX. Existing double EX field damage/healing remains.
- Updated both EX descriptions and verified exact throw counts, ten-second cutoff, restored normal timing and the original Elite Cooking rate.

## Alpha 2.16.0 - Flattening Mustache
- Added Mustache Medal + Bean Bag Bomb Synnergy, falling medal impacts and explosions, Flat-character bonus and Racer Pass scaling.
- Glory to Mustaches doubles medals for 10 seconds; Flatten lasts 2 seconds normally and 6 seconds during EX.
- Added medal/explosion composite icon and rectangle-enclosed mushroom drawing recognition, admin casting and both runtime integrations.
- Validated attack damage, target cap, fusion, timing, icon composition and existing menu/casting behavior.

## Alpha 2.17.0 - Winter Season
- Added Student Handbook + Splash! fusion, Winter Season.png icon, five permanent orbiting handbooks and independent fixed 8-frame icicle firing; Haste affects neither orbit nor cadence.
- Book damage 25%, icicles 70%; book hit cooldown 40 frames, shards 15 frames, seven shard hits, 25-frame shard lifetime, 1200px/s shards. Enhancement/Growth split uses five books. Racer Pass scales books, orbit and shards.
- Cascade of Winter adds five outer books for 15 seconds; outer books fire two icicles per shot. Buff timer uses existing lower-left HUD.
- Assumed 30% slow lasting one second, refreshed by icicle hits; shares strongest-only area slow with Destroyer of Taste rather than multiplying slows.
- Drawing uses two tall, diagonally overlapping rectangles to distinguish it from the Princess and Key's three squares. Full 124-case/31-skill drawing safety suite passed.
- Focused combat/fusion/admin/menu tests passed. Shared enemy spatial index is built once per update, with swept circular projectile hitboxes.

## Alpha 2.18.0 - sea shells by the sea shore
- Added Time to Surf + Orbital Compass Synnergy with Shell.png icon; eight directions staggered five frames apart, 2-second interval/minimum 40 frames at 200% Haste.
- Shell damage 175%, waves 393.75% (2.25x shell damage). Unlimited shell piercing, 20-frame per-target lock, 1-second/480px travel then 0.25-second wave burst. Waves hit a target once (90-frame cooldown exceeds lifetime). Size areas 200%/400%, shared Racer Pass size scaling, circular swept shell hitboxes, eight-way enhancement/Growth split.
- Small 7-frame/180px-per-second knockback uses the existing resistance/immunity controller and Racer Pass strength.
- She sells seashells by the seashore. EX lasts eight seconds. Each qualifying volley has two generations of two-child shell splits before final waves (8 roots, 16 children, 32 final shells). Descendants complete their bounded sequence after buff expiry.
- Opposing vertical arrows support separate shafts/heads and joined arrows. Added guide, admin casting, runtime lifecycle/autoattack/aura/ready hooks, save ID and fusion recipe.
- Focused combat, recursion, lifetime, Haste floor, hit, fusion, menus and drawing tests passed.
- Drawing validation also covers noisy mouse strokes, reversed stroke order, joined arrows, missing/unavailable/cooling skills and the complete 32-skill rival pool. Widened shaft tolerance after a rough-stroke rejection; opposing-half geometry remains mandatory.
- Full regression completed: all 128 canonical/rough mouse patterns passed against 32 skills, including rival/cooldown/missing-component safety.

## Alpha 2.19.0 - Shell Core
- Added fourth Super Synnergy: sea shells by the sea shore + MAX/Super Prophet Core, using Event 58 - Turtle Shell.png. Normal one-Super/Golden-Hammer requirements and item-slot consumption apply.
- Four-second staged attack: turtle logo (80%,10-hit budget) and eight boomerang conches (80%); after one second, 50 seashells (120%) plus three waves per frame for 30 frames (53.3%,7-hit budget). Shared ten-way enhancement/Growth splitting, size and knockback scaling, circular swept projectile hitboxes.
- All EX cooldowns reduced by 30%. Successful EX use grants +50% to Max HP, ATK, SPD, CRT, pickup range and Haste for 10 seconds, gated by a 30-second trigger cooldown. Temporary Max HP adds no free healing and cannot contaminate permanent shop/level-up/Sugar Cubes HP; Hardcore remains one HP.
- EX: The shells she sells are seashells, I'm sure. lasts ten seconds. Assumed double conch/seashell counts (16/100), with triple damage for all Shell Core attack components. Waves retain three-per-frame cadence.
- Horizontal opposing-arrow drawing is distinct from the base weapon's vertical arrows. Added guide, buff timers, admin cast, save ID and both runtimes' reset/autoattack/aura/ready hooks.
- Focused tests cover staged counts/return movement, damage, EX, cooldowns, six-stat effects, HP cleanup/shop/Sugar/Hardcore interaction and real MAX Prophet fusion.
- Full drawing safety regression passed: 132 canonical/rough patterns against all 33 skills, with unavailable/cooling skill protection, incomplete-symbol rejection and mixed/blank ink checks.

## Alpha 2.20.0 - Pipe Bomb
- Added Serve! + Bean Bag Bomb Synnergy using Dimensional Machine Parts.png. One 100% damage projectile, 900px/s, five-second flight lifetime, three-second interval/minimum one second at 200% Haste.
- Accepted contact attaches the bomb before resolving damage, so a lethal contact still triggers it. Attached bombs follow their carrier and wait for its death; kills by any source detonate carried bombs. Missed hits do not attach. Multiple attached bombs detonate independently.
- Carrier death creates a fixed 240px blast radius, unaffected by size buffs; damage 300% at 0/0.5/1/1.5 seconds over 95 frames. Small knockback and a short additive screen shake. Existing artillery animation stretches through the blast once without looping.
- I mailed you a pipe bomb EX attaches one bomb to each visible non-boss/non-crate target without dealing initial damage. Explosions can damage bosses normally.
- Cast with a square enclosing TNT. Recognizes separately drawn or joined T strokes. Rejects boxless TNT; restricted Riding Waves to at most two flowing strokes to prevent its previous false match on disconnected lettering.
- Added guide, admin cast, fusion/save registry, icon and both runtimes' lifecycle/autoattack/aura/ready/shake hooks. Projectile alone inherits Racer Pass size; explosion radius stays fixed.
- Focused combat, timing, carrier death, size/miss, fusion, EX filter, lifecycle and pattern tests passed.
- Full drawing regression passed136 canonical/rough patterns against34 skills. Alpha2.20.0 deployed; live weapon, recipe, recognition, runtime and icon verified against source. Superseded Hosting version removed after release.

## Alpha 2.21.0 - Broken Regulations
- Added Student Handbook + Wakamo's Bayonet Synnergy. Uses bayonet artwork as a held longsword and an original-asset canvas icon with split handbook halves behind a bayonet/slash frame. Regular Synnergy icon glow stays pink-purple.
- Damage300%, four-second sword,400-frame interval/minimum240frames, ten-frame per-target cooldown, infinite hit limit,200% area and180 base reach. Moving adds0.25 degrees/frame of spin speed per frame, capped30; idle subtracts0.2 per frame down to0. Actual displacement also detects movement during animation-locked skills.
- Swept melee blade collision covers the angular arc without tunneling, with small4-frame/240px/s knockback and shared Racer size/knockback effects. Brief blade afterimages show rotation.
- Criminal Regulations holds the sword for10seconds at30 degrees/frame times5, and5x weapon size. Damage stays the weapon's normal300% before existing skill modifiers. EX is available under the admin autoattack toggle; normal timing resumes afterward.
- Added sword silhouette reference/recognition/guide, fusion/save/admin registration and both runtime lifecycle/ready/autoattack/aura integrations.
- Focused movement, lifetime, Haste floor, damage/hit lock, collision, knockback, size, EX expiry, fusion and composed-icon tests passed. Four canonical/rough sword patterns pass against35 rivals.
- Full safety suite passed140 canonical/rough patterns against35 skills. Release isolation/default/login/pop-out checks passed.

## Alpha 2.22.0 - Armed Supernova
- Added Orbital Compass + Supernova Synnergy with Alice_Armed_UE.png icon/projectile. Four radial armed weapons per50-frame volley, minimum10frames at400% Haste.100% projectile damage/15-frame per-target cooldown,300% beam damage/60-frame cooldown, shared four-way damage-bonus splitting.
- Defaulted unspecified discharge delay to1second and beam lifetime to1second. Deployed weapons travel up to400px at480px/s, then aim at the nearest live target when firing. Projectile area200%, beam area300%, shared Racer size effects and swept hitboxes.
- Uses Supernova beam width/length and the same bloom/colors/pulse/rounded-shoulder settings, shared firing rings, and an expanding discharge shockwave. Shockwave is visual only because no separate damage value was supplied.
- Supernova for Abi-Eshuh:12seconds. Confirmed beam kills immediately spawn one armed needle without waiting for autoattack cooldown. Every original weapon has a shared budget of5 bonus needles across its descendants, preventing unlimited multi-kill branching. Projectile kills and kills after EX expiry do not trigger it.
- Octagon pattern requires eight distinct flat sides/corners, with rough drawing tolerance and rotation support. Circles, squares, hexagons and decagons are rejected.
- Added guide, admin casting, recipe/save registry and both runtime lifecycle/ready/autoattack/aura hooks. Focused combat, timing, Haste, damage, chain-budget/expiry, size, fusion/reset/disposal and polygon safety tests passed.
- Full drawing safety suite passed144 canonical/rough cases against36 skills; missing/cooling skill routing, incomplete symbols and mixed/blank ink remain protected. Release isolation/default/login/pop-out tests passed.

## Alpha 2.23.0 - Supercharged Bayonet
- Added Wakamo's Bayonet + Luminous Nova Synnergy. Used table count4 over opening prose's three. Reuses bayonet artwork with electric glow, plus an original-asset/inline-lightning icon and regular purple Synnergy icon glow.
- Four homing bayonets acquire targets within250px; life4s, attack5s/minimum4s,80% damage,0.5s per-bayonet hit lock. Defaulted unspecified movement speed to360px/s and turn speed8rad/s; without targets they orbit near the player.
- Accepted bayonet impacts cause176% lightning damage to up to10 nearby enemies, base radius150px (300% area); size modifiers scale bayonet and lightning area. All four bayonets in a volley share a fixed20-frame lightning trigger cooldown. Lightning has a0.5s per-target hit lock per volley. Lightning uses four-way damage-bonus splitting and adds no extra split.
- I cast Thunder Spell! lasts16seconds: each permitted trigger strikes every visible enemy once, including bosses, without a global10-target cap; off-screen targets stay excluded. Existing per-target hit lock still applies.
- Single-line lightning zigzag pattern, EX guide/admin/save/fusion registration and both runtimes' lifecycle/ready/autoattack/aura hooks added.
- Focused tests pass for homing/range/lifetime,80%/176% damage, shared proc cooldown,10-target normal cap versus screen-wide EX filtering, hit lock/expiry, Haste4s floor, Racer/split4, fusion/reset/runtime and composed icon. Four rough/canonical bolt patterns pass against37 rivals.
- Full drawing regression passed148 canonical/rough patterns against37 skills, including missing/cooling skills, mixed/blank ink and missing-component protection. Alpha isolation/default/login/pop-out checks passed.

## Alpha 2.23.1 - Supercharged Bayonet icon
- Replaced the single large lightning symbol behind the bayonet with six blue electric arcs surrounding the original Wakamo bayonet artwork. Preserved its pose/size, transparent background and shared icon integration.
- Existing charged-icon and other composed-icon checks passed. Combat behavior is unchanged.

## Alpha 2.24.0 - Ace of Spades
- Added Molotov Cocktail + Throwing Cards Synnergy, card tags for Phrenapates kill healing, save/admin/fusion/guide integration and both runtime lifecycle/autoattack/aura/ready/ground-layer hooks.
- Shop Card.png is already used by Full House; created inline fanned A/K/Q/J spade faces using Throwing Cards' original silhouette/border as the reverse-side template. Existing Full House icon stays unchanged. EX uses all52 suited ranks plus4 labeled Jokers to match the requested56-card count.
- Normal volleys throw3ace cards per description, despite table attack count1. Damage-bonus splitting retains the table's1 attack.300% impact damage and175% lava pool damage; impact radius100, pool radius150, pool life2s with0.5s ticks. Haste affects1s interval down to5frames at1100%, never pool hit rate. Racer/general size modifiers affect impact and pool area.
- Slight of Hand throws56 cards over one second. Each EX pool doubles radius, duration to4s and pool damage to350%; card impact remains300%. Existing napalm animation draws below actors/loot and above play-area background.
- Spade reference/guide/recognition includes pointed crown and narrow stem; heart/circle rejects and rough/reversed drawing tolerance verified.
- Focused combat/EX/deck counts/timing/Racer/Haste/split/actual Phrenapates heal/MAX fusion/reset/runtime and custom fan icon tests passed. Existing composed icons and menus/casting checks passed.
- Full drawing safety regression passed152 canonical/rough cases against38 skills, including unavailable/cooling skill routing, missing components, mixed/blank ink and cancellation checks. Release validation passed.

## Alpha 2.24.1 - Molotov, map EXP and late endless fixes
- Molotov counts were already1/2/3/4, but nearest-midrange targeting placed every extra bottle on the same point with overlapping flight paths. Added per-volley landing reservations, nearby alternatives and lateral flight spread. Normal targeting/range distribution and ARSON behavior remain intact.
- Map switching now preserves EXP IDs/values, retains playable world positions and moves invalid landings to safe ground; unplaceable reports remain pending and retry. Credits/other map pickups retain prior map-clear behavior. Fresh-run/reset clears all ground loot. Far invalid EXP falls back near the player without searching thousands of distant positions.
- Doubled Midori, Yuuka and Sensei sprite size through their shared size ratio0.9->1.8, affecting both runtime templates consistently.
- All13 listed endless regular types end25:00: mobs1-3, Pedrozilla, Arius1-3, Highlander1-3 and sweeper variants. Midori-only regular arrivals start25:00 at0.5/s, smoothly ramp to the existing invasion/adaptive rate by30:00 and stay Midori-only afterward.
- Removed the legacy25-minute mixed-pool resurrection and bypassed campaign fallback for late arrivals. Explicit Midori Invasion events also start sparse and ramp to their existing full rate over120seconds.
- New regressions verify visibly separate bottles/fires atLv1/3/6/MAX with one target, EXP persistence/relocation/retry/reset, exact25/30-minute pool/rate boundaries, event ramp and2x special templates. Existing Molotov/ARSON, campaign, Midori, spawn routing/crowding, food/admin EXP and warm retry/home tests passed.

## Alpha 2.24.2 - Corrected Midori handoff
User correction: Midori begins at internal 30:00, with all other ordinary endless enemies stopping at 30:00. Retained gradual ramp: Midori reaches full arrival rate at 32:00. Existing enemies are not removed. Boundary and campaign regression checks passed.


## Alpha 2.24.3 - Eliminate and fresh-run handoff fixes
Eliminate removes its chosen option without rerolling remaining offers or consuming the pending level. Fresh chosen-kit and retry/testing starts fill final Max HP after account/admin effects. Removed stale retry arena capture; warm reveal waits two animation frames and viewport resizes on page restore/window resize/first frame. Targeted menu, HP, retry/home and abandonment checks passed. Intermittent visual zoom behavior requires in-play confirmation.


## Alpha 2.24.4 - One slot per enemy
The visible spawn limiter still weighted elites as three slots. Seventeen elites reached 51 slots and forced the 2/s crowd rate. All enemies now count once; offscreen exclusions and actual 50-enemy crowd slowdown remain. Running spawn, elite threshold, Customer Service and Midori handoff regressions passed.


## Alpha 2.25.0 - Spiked Serve
Added MAX Serve! + MAX Molotov Cocktail Synnergy: five flaming beach balls staggered by 7 frames every 150 frames, 30-frame minimum; projectile200%, initial pool50%, trailing pools130%. Initial pool hits every15frames, trailing every10frames; pools last4seconds and new trails every45frames unaffected by Haste. Targets remain ignited until death per user clarification. Critical Hit! lasts10seconds, doubles napalm damage/radius/lifetime and halves damage/creation intervals. Added composed flaming Serve icon, three-vertical-slice circle drawing, pause reference, admin cast, save ID, recipe and both runtimes. Spatial index reused per update. Tests: weapon/fusion/Haste/EX/ignition, pattern, existing Ace/pause/icon;156 drawing safety cases against39 skills passed.


## Alpha 2.25.1 - Limited elite/boss ignition
Spiked Serve normal targets remain ignited until death. Boss/elite/Mega ignition ends after losing a randomly selected10-25% Max HP from the HP at ignition (including impact). Repeated hits do not extend active ignition threshold. Existing pools expire normally; later fresh ignition may apply again. Weapon and threshold regressions passed.


## Alpha 2.25.2 - Equipped EX browser and Armory reference
Pause EX skills now show only currently equipped weapon skills; Protocol SUPERNOVA includes inherited Princess/Key EX and ultimate. Keyboard navigation skips hidden entries, empty loadouts have a message. Pristine EX articles are registered before pause formatting and independently cloned for Armory hover/focus preview on Sora's left side. Preview includes weapon description, EX descriptions and casting patterns; locked content stays unknown. Added Plana umbrella as a Character Weapons section after existing sections, preserving order and using dynamic85-slot count. Armory, pause, reference, title and shop tests passed.


## Alpha 2.25.3 - Development/main integration audit
Both local branches point to94a12890 and all Development runtime files were present in generated targets. Found actual EX filtering regression: .pause-ex-weapon display:flex overrode hidden; added explicit hidden visibility CSS. Updated stale18-recipe assertion to19 plus unique Spiked Serve presence. Added runtime-sync regression comparing231 runtime files to both generated targets with intentional live transformations and normalized transformed text line endings. Final259 test files passed, including156 drawing safety cases/39skills. All six runtime entry graphs linked224modules each; build validated3850 asset references. Regenerated public copies/version. No account data changes.


## Alpha 2.26.0 - Summer Vacation
Added Serve! + Time to Surf Synnergy using Azusa_Swimsuit_Portrait.png. Bouncing volleyballs100% damage,35-frame interval,unlimited hits with15-frame hit cooldown,175% projectile size,150-frame duration, speed10px/frame. Expiry explosion uses explicit table130% (over conflicting1.8x prose),210% size and15-frame animation. Accepted hits mark targets for20% bonus damage taken until death. Hot sunny day affects current visible enemies with50% replacing20% for10seconds; returns to20% only if previously/then marked, and stacks additively with other target vulnerability. Mild red screen tint. Added8-ray sun recognition, pause/Armory reference, save/admin/recipe and both runtime integrations. Weapon,pattern,debuff,recipe,Armory and runtime graph checks passed.

Validation completed:160 canonical/rough drawing cases across40skills passed;3854 runtime assets validated; generated runtime sync and Alpha checks passed.

## Alpha 2.27.0 - Cheerleading Practice
Added MAX Cheering Balloons + MAX Saint Predator Synnergy with Kotori_Cheerleader_Portrait icon.15 radial balloons per75frames,10-frame minimum,200% damage,30-frame per-target cooldown,2second lifetime,speed600px/s. One target per collision then bounce, with further impacts after cooldown; terrain and screen reflections. Size60% plus0-40% grade bonus; Racer Pass affects only grade bonus;Flat1.2size/damage. One, Two! One two three four! triples firing frequency and doubles damage10seconds with buff timer. Three overlapping circles in triangle casting, pause/Armory/save/admin and both runtime hooks. Strengthened roundness validation to reject Princess/Key boxes. Weapon/fusion/Racer/Flat/bounce/damage/expiry tests passed;164 pattern safety cases/41skills passed;both226-module runtime graphs linked.


## Alpha 2.28.0 - Frosted Beach
Added MAX Splash! + MAX Orbital Compass Synnergy, Equipment_Icon_Necklace_Tier2.png icon per user.3shells staggered10frames per200-frame attack,60-frame minimum,200%shell/400%snowflake damage,31-frame shell/30-frame explosion life,speed600px/s. Fixed snowflake branches use visible geometry and ignore size buffs; shells have sprite-sized circular collision and scale with Racer.30%freeze proc lasts2seconds. Temporary unspecified cold damage uses proposed200%weapon damage once persecond while this weapon freezes target. Last Winter freezes visible enemies inclbosses10seconds with samecoldticks;offscreen unaffected. Existing freeze overlay/contact/animation behavior reused. Asterisk3crossinglines60degree reference,save/admin/recipe/pause/Armory and both runtimes. Targeted tests pass includingfreezechance boundary,size-exclusion,Haste floor,DoT expiry and fusion;227-modulegraphs link.

Final validation:168 canonical/rough drawing cases across42skills passed;234 runtime files synchronized,3866 assets validated and Alpha checks passed.

## Alpha 2.29.0 - Snow Queen Nagusa
Super Synnergy: Frosted Beach + MAX/Super Sports Drink with Golden Hammer;consumes item and one-run Super craft. Nagusa_Icon_2.png icon,global20Crit in rolls and panels. Mist fixed300radius,220%damage/.5s,5secondattack with5.33secondfields,unaffected bysize/Haste. Every accepted hit freezes2seconds;40%chance adds75%cold ticks every20frames for2seconds. Nagoos uses5fullcrossinglines(10rays),confirmedbyuser.10secondwindow continuously freezes visible/entering enemies;nonboss freezes useInfinity and staypermanent,canonicalbosses receive remainingEXtime and thawafter10seconds exceptothernormalfreezes. Existingfrozenanimation/contact/overlayreused. Bufftimer,save/admin/pause/Armory,bothruntimes wired. Realfusion,globalcrit/panel,40%boundary,mist/size/Haste,coldticks,permanent/boss/enteringEXtests passed.172drawingcases43skills passed;228modulegraphslinked.


## Alpha 2.30.0 - Multi Launch Rocket System
Added MAX Supernova(aris-laser)+MAX Saint Predator Synnergy,MP_Firearm.png icon. Two permanent opposing missile streams rotate counterclockwise once per6seconds,275% damage,.5second perbeam cooldown,base26wide/400long(130%X/400%Y),scale withsize andignoreHaste. Reuse Saint Predator missile art; dead target hit records pruned everycycle. ICBM launches skyward/returns at1.5seconds,defeats everyregisterednonbossenemyincludingoffscreen;canonicalbossesandcratesexcluded. Crosshair hascircleandfullhorizontal/verticallinesprotrudingoutside soStrict Rules remains distinct. Recipe/save/admin/pause/Armory/bothruntimes integrated. Weaponfusion,damage,cooldown,size,Haste,ICBMoffscreen/boss tests passed;176drawingcases44skills passed;229modulegraphslinked.


## Alpha 2.30.1 - Retire stale default Hosting site
User reports Sensei umbrellaNot yet revealed ondev account. NativeUIinspection found actualopenURLorbitrail-c6ff3.web.app/Development/movement.html withold26/84catalog(16weapons,8items),whilecanonicalorbitrail.web.appincludesSenseiandcurrent85slots. HTTPconfirmedoldoriginarmory lacksSenseifactory;currentoriginhasit. No unlocklogicchange:devbypassalreadyworks,testedwithsave refresh/simulationexit. Addedfirebase.legacy.json andtinyhosting-redirect/index.html;legacyapp routesredirect topath-equivalentcanonicalorigin,leavingFirebaseauthreservedroutesalone. Mainpostdeployupdateslegacyredirectautomatically. Retentionwhitelistsbothknownsitesandkeepsactiveversions,retiringolddefaultsitegameassetsafterredirectpublication. Hostingredirect/retention/accountunlocktests passed.


## Alpha 2.31.0 - Cleaning and Clearing
Added MAX Maid Force + MAX Sensei umbrella Synnergy withC_26C_Icon.png. Melee110%damage,4secondattack,1framefloor,200%area(80pxbaseburst),.5secondlifetime,1secondsharedtargethitcooldown. Initialbluegas expands;65%chanceafteracceptedhit emitsblackgasatenemyposition(.06seccascadedelay);childburstscancontinuepropagationwithoutgenerationcap. Useranswered1forinstantKOchance:1%peracceptedhit,usesexistingboss/miniboss/instantKOimmuneprotections;normaldamagealwaysretained. NoEXprovided,exSkillfalse andnoinventedpattern. Recipe/save/admincatalog/Armory,bothruntimes,autoattack/reset/BadCookingaurahookswired. Weaponchain/proc-boundary/damage/cooldown/expiry/Hastefloor/fusiontests passed;230modulegraphslinked.

## Alpha 2.32.0 - Pure Cleaniness and blue gas
User correction:allCleaningandClearinggasblue;removedallblackgasgradient/puffcolors. AddedPureCleaninessEX,oneblueburstpercurrentenemyincludingoffscreen/bosses(excludeslootcrates),normal.5secondburststats/spreadchance/KOprotections/sharedhitcooldownretained. EXidentitypropagatestochildrenforEXdamagescaling. Single4pointsparkleoutlinecastingwithconcavewaists,distinctfromSqueekyClean5pointstar/spade/plain diamond. RecipeEXenabled/adminmapping/pauseandArmoryreference/bothruntimes/iconwired. Weapon/blue-render/EXtarget/childidentity/menu tests passed,180drawingcases45skills passed,230modulegraphslinked.



## Alpha 2.33.0 - Sensei's Fury
Added the 25th Synnergy: MAX Throwing Cards + MAX Sensei's Umbrella. Uses Senseis Fury.png, Melee/card tags, teal and light-cyan crescent slashes, 85% damage, 5-frame attack interval with 3-frame floor, 160% area, 900 px/s speed, 320 px travel, unlimited piercing, 1-second per-projectile target cooldown, and enhancement split count 4. It was supposed to be my win! boosts newly emitted slashes to 10x damage and map-edge travel for 10 seconds. Finite map axes use physical bounds; unbounded axes use the visible edge. Added rectangle enclosing circle enclosing X casting, with explicit exclusions from School Rules and Pipe Bomb's TNT detector. Integrated recipe, save ID, admin EX, pause/Armory reference, reset/autoattack/aura/readiness hooks in both runtimes. Targeted combat/fusion/render-color/menu tests and both 231-module import graphs passed.

Validation and release: 184 canonical/rough drawing cases against all 46 skills passed, including missing components, wrong-loadout/cooldown rejection and mixed ink. 238 runtime files match both generated targets; Alpha release checks passed. Published Alpha 2.33.0. Live seven-module byte comparison and release manifest match build; legacy Development URL redirects to canonical site. Both Hosting retention hooks kept one active version and removed one superseded version.


## Alpha 3.0.0 - Complete Synnergy roster and Drumbarka movement prototype
User declared all Synnergy and Super Synnergy weapons complete: major milestone release. Added Development-only Drumbarka assembled from the existing head/core/turret/cannon and articulated arms/claws/six legs. Alpha-bounded source crops avoid 1024px padding distortion; shared joints animate with horizontal gait, acceleration, braking and reversal. Direct spawn opens the first-map temporary horizontal preview; J/L and hold buttons move Drumbarka outside the upper player boundary. Player remains separately controlled. Spawn-with-animation button is disabled until missing arrival sprites are supplied. Remove/reset/map switch clears rig and test mob state. Live gameplay has no active raid controls or prototype asset preload.
Optional raid mob events use ordinary enemy templates, time-scaled existing enemy variants, flanking/reinforcement arrivals and damage-adaptive HP targeting 1-3 seconds normal / 30-60 seconds elites/Megas. Seed-0 one-HP override is temporarily disabled and restored on exit. Damage estimates bootstrap from player damage/loadout and adapt from per-target hit samples, avoiding total-AOE-DPS multiplication; existing normal HP scaling is a floor. These are provisional targets, not a guarantee for all weapons, while final stats remain unspecified. Campaign stages, normal events and all boss spawn paths are suppressed during the test. Drumbarka itself has no combat HP/attacks yet.
Future requested attacks recorded: Cannon, Oil Breath, Claw smash, Waves, single/double/triple swing, Beating smashes, left/right Dash, Leap, destructible Map Blocker, Roar/reinforcements with shake, Tsunami. Final raid map and combat stats pending user assets/directives.

Validation: 22 assets and joint assembly rendered in headless Chrome. Corrected local-only test harness import/reveal behavior; actual Development initialization, direct spawn and movement run with zero browser errors. No product startup fix was required for the harness artifact. Rig/raid controls, HP target formulas and seed restore tests passed; spawn-routing, default reset and settings persistence regressions passed; both 234-module graphs linked. 241 runtime files synchronized and Alpha checks passed.

Release verified: Alpha 3.0.0 live; seven Development modules match generated bytes, rig PNG loads, production guard is present and legacy site redirects correctly. Both retention hooks kept one active version. Browser raid-event test produced 52 tagged mobs with zero bosses and no JS errors; reset removed all raid mobs and the rig. HP examples were derived per spawn (e.g. 122-147 at current test damage), not fixed health.

## Alpha 3.0.1 - Drumbarka proportions and transparency
User correction: center cannon on its post, claws 5x larger, transparent backdrop and boss at least playarea-sized. Cannon now uses explicit source-space turret socket (450,402) and barrel attachment (514,225), rotated to put the attachment rather than muzzle into the mount. Claws extend fivefold about shared wrist anchors. Display scale is max(viewport width,height)/650 with no old height-based 1x cap. Body stays above the field with 180 local units of root offset; enlarged claws can extend into the field. Removed the opaque slate rectangle entirely; existing transparent PNGs remain unchanged. Joint/movement/raid regressions and new size/socket/no-backdrop checks passed. Rendered on checkerboard to inspect alpha, mount and enlarged claw proportions. 241 runtime sync and Alpha checks passed.


## Alpha 3.1.0 - First successful EX cutscenes
Added extensible skill-cutscene registry; supernova-beam uses sprites/cutscenes/supernovaEX.gif (600x338,64 frames,3880ms,source loop0). User explicitly confirmed Supernova beam EX, not Protocol SUPERNOVA ultimate. First successful cast per run defers the complete existing effect callback, pauses simulation and cooldown clocks through isGameplayPaused, releases held controls, and plays a fresh object-URL GIF over the game area with contain scaling. Browser/UI animation remains live; one full GIF cycle then overlay removal resumes simulation and starts beam. Later successful casts run immediately. Failed recognition never reaches this hook; unrelated skills unchanged. Run reset clears seen flags; map change/quit cancels pending effects and revokes resources. Preload errors/aborts, image errors and watchdog expiry resume accepted casts without marking as seen or trapping pause. Pause/level-up UI blocked during cutscene. Admin slot casting shares the same success hook.
Validation: first-only/duration/reset/cancel/error/watchdog/resource tests passed along with casting/aim/Aris/admin/pause regressions. Headless browser: first and during-cutscene run time0/cooldown180, GIF natural width600; afterward game time advanced0.7166, overlay removed, seen true, second cast did not open cutscene, no errors.

## Alpha 3.1.1 - Optional EX cutscenes
Added account-owned setting:ex-cutscenes (default1) to both home and pause settings. Both runtimes read current account flag before starting cutscene gate; disabled bypasses overlay/pause and invokes accepted EX immediately, without consuming first-play marker. Existing saves default enabled through schema normalization; account isolation and existing guest persistence use current save store. Home settings allow keyboard interaction with checkbox controls. Settings sync/default/restore/isolation and disabled/re-enabled cutscene tests passed; runtime sync and Alpha checks passed.

## Alpha 3.1.2 - Drumbarka bottom raid health bar
Added wide bottom-of-game Drumbarka boss HUD with 1,000,000 total HP centered and 999x remaining bar layers at far right. Rig spawns with hp/maxHp1,000,000; display divides that total into999 layers and supports partial/depleted health. Existing prototype has no damage/combat integration yet. Bitmap text stays transparent; explicit HUD sizing overrides general game-canvas sizing. Buff icons move above active bar. HUD binds only in Development raid tools, follows rig visibility, clears on reset/remove/map changes. Portrait and actor placement unchanged. Unit HP/layer/display/visibility/ARIA/reset checks passed, checkerboard/layout browser render inspected;243 runtime sync and Alpha checks passed.
