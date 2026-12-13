// Factual recipe/skill data checked against Method's individual Forever profession pages, 2026-12-13.
const professionPaths={
Alchemy:`1|10|Minor Arcane Elixir|9
10|55|Elixir of Minor Defense|45
55|90|Elixir of Minor Fortitude|Until target
90|120|Elixir of Wisdom|30
120|135|Lesser Mana Potion|15
135|150|Fire Oil|15|Keep for Fire Power
150|165|Elixir of Fire Power|15
165|195|Mana Potion|Until target
195|230|Nature Protection Potion|Until target|Glyx Brewright, Booty Bay (28.1,78.1)
230|265|Dreamless Sleep Potion|Until target
265|300|Elixir of Greater Defense|Until target|Faction recipe vendor`,
Enchanting:`1|2|Runed Copper Rod|1|Copper Rod; Mote of Magic
2|20|Enchant Bracer - Inferior Stamina|18|18 Mote of Magic
20|75|Enchant Chest - Inferior Stamina|57|57 Strange Dust
75|104|Enchant Bracer - Minor Stamina|30|60 Strange Dust
104|105|Runed Silver Rod|1|Silver Rod; 3 Strange Dust; 4 Lesser Magic Essence; Shadowgem
105|130|Enchant Shield - Minor Stamina|25|25 Lesser Astral Essence; 25 Strange Dust
130|155|Enchant Bracer - Lesser Stamina|25|25 Soul Dust
155|156|Runed Golden Rod|1|Golden Rod; Iridescent Pearl; Greater Astral Essence; Soul Dust
156|160|Enchant Shield - Lesser Stamina|4|4 Lesser Mystic Essence
160|180|Enchant Boots - Lesser Agility|20|20 Soul Dust
180|200|Enchant Bracer - Strength|20|20 Vision Dust
200|201|Runed Truesilver Rod|1|Truesilver Rod; Black Pearl; Greater Mystic Essence; Vision Dust
201|205|Enchant Chest - Greater Intellect|4|4 Lesser Mystic Essence
205|225|Enchant Cloak - Greater Defense|20|20 Vision Dust
225|250|Enchant Gloves - Agility|35|35 Vision Dust
250|270|Lesser Mana Oil|25|25 each Dream Dust, Purple Lotus, Crystal Vial
270|300|Enchant Shield - Greater Stamina|35|210 Dream Dust`,
Cooking:`1|50|Brilliant Smallfish|52|52 Raw Brilliant Smallfish
50|100|Longjaw Mud Snapper|55|55 Raw Longjaw Mud Snapper
100|150|Bristle Whisker Catfish|55|55 Raw Bristle Whisker Catfish
150|175|Curiously Tasty Omelet|27|27 each Raptor Egg, Hot Spices
175|225|Mithril Head Trout|55|55 Raw Mithril Head Trout
225|300|Spotted Yellowtail|130|130 Raw Spotted Yellowtail`,
'First Aid':`1|45|Linen Bandage|~49|Linen Cloth
45|75|Minor Healing Potion|38|38 each Empty Vial, Mild Spices, Peacebloom
75|80|Heavy Linen Bandage|13|26 Linen Cloth
80|115|Wool Bandage|55|55 Wool Cloth
115|150|Heavy Wool Bandage|55|110 Wool Cloth
150|180|Silk Bandage|43|43 Silk Cloth
180|210|Heavy Silk Bandage|43|86 Silk Cloth
210|240|Mageweave Bandage|48|48 Mageweave Cloth
240|260|Heavy Mageweave Bandage|25|50 Mageweave Cloth
260|300|Runecloth Bandage|~70|Runecloth`,
Engineering:`1|30|Rough Blasting Powder|60|60 Rough Stone
30|50|Handful of Copper Bolts|30|30 Copper Bar
50|69|Rough Copper Bomb|22|22 Copper Bar; 22 bolts; 44 powder; 22 Linen Cloth
69|70|Arclight Spanner|1|6 Copper Bar
70|75|Rough Copper Bomb|8|8 Copper Bar; 8 bolts; 16 powder; 8 Linen Cloth
75|90|Coarse Blasting Powder|51|Coarse Stone
90|100|Coarse Dynamite|17|51 Coarse Blasting Powder; 17 Linen Cloth
100|105|Silver Contact|5|5 Silver Bar
105|125|Bronze Tube|25|50 Bronze Bar; 25 Weak Flux
125|140|Heavy Blasting Powder|30|30 Heavy Stone
140|150|Whirring Bronze Gizmo|15|30 Bronze Bar; 15 Wool Cloth
150|160|Bronze Framework|15|30 Bronze Bar; 15 Medium Leather; 15 Wool Cloth
160|175|Explosive Sheep|15|30 Heavy Blasting Powder; 15 gizmos; 15 frameworks; 30 Wool Cloth
175|176|Gyromatic Micro-Adjustor|1|4 Steel Bar
176|195|Solid Blasting Powder|60|120 Solid Stone
195|200|Mithril Tube|6|18 Mithril Bar
200|215|Unstable Trigger|19|19 each Mithril Bar, Mageweave Cloth, Solid Blasting Powder
215|238|Mithril Casing|38|114 Mithril Bar
238|250|Hi-Explosive Bomb|19|38 casings; 19 triggers; 38 powder
250|260|Dense Blasting Powder|31|62 Dense Stone
260|288|Thorium Widget|31|93 Thorium Bar; 31 Runecloth
288|300|Thorium Tube|14|84 Thorium Bar`,
Tailoring:`1|45|Bolt of Linen Cloth|60
45|55|Heavy Linen Gloves|10
55|80|Bolt of Woolen Cloth|Until target
80|85|Woolen Cape|6
85|95|Gray Woolen Shirt|12
95|100|Double-Stitched Woolen Shoulders|5
100|120|Bolt of Silk Cloth|40
120|135|Azure Silk Hood|17
135|140|Small Silk Pack|5
140|150|Bolt of Mageweave|Until target
150|170|Crimson Silk Vest|20
170|190|Crimson Silk Pantaloons|25
190|215|Black Mageweave Gloves|38
215|225|Red Mageweave Bag|18
225|240|Runecloth Belt|25
240|260|Runecloth Gloves|31|Compare Brightcloth Cloak
260|300|Runecloth Shoulders|58`,
Leatherworking:`1|30|Light Armor Kit|30
30|55|Cured Light Hide|Until target
55|75|Embossed Leather Gloves|Until target
75|90|Cured Medium Hide|15
90|105|Light Leather Pants|Until target
105|125|Hillman's Shoulders|20
125|130|Heavy Leather|Until target
130|140|Cured Heavy Hide|Until target
140|155|Hillman's Leather Gloves|Until target
155|165|Barbaric Shoulders|10
165|195|Guardian Gloves|Until target
195|210|Nightscape Headband|Until target
210|225|Nightscape Pants|15
225|245|Wild Leather Leggings|20|Quest chain required
245|265|Wicked Leather Gauntlets|Until target|Faction pattern vendor
265|285|Runic Leather Headband|20|Jase Farlane, Eastern Plaguelands (70.8,48.2)
285|300|Heavy Scorpid Helm|Until target`,
Blacksmithing:`1|25|Rough Sharpening Stone|25–30|1 Rough Stone each
25|50|Rough Grinding Stone|25–30|2 Rough Stone each
50|70|Coarse Grinding Stone|40–60|2 Coarse Stone each
70|85|Runed Copper Belt|15|10 Copper Bar each
85|95|Rough Bronze Leggings|10|6 Bronze Bar each
95|100|Patterned Bronze Bracers|5|5 Bronze Bar; 2 Coarse Grinding Stone each
100|115|Heavy Grinding Stone|30|3 Heavy Stone each
115|125|Patterned Bronze Bracers|10|5 Bronze Bar; 2 Coarse Grinding Stone each
125|155|Bronze Warhammer|30|8 Bronze Bar; Strong Flux; Medium Leather each
155|160|Green Iron Bracers|5|6 Iron Bar; Green Dye each
160|175|Golden Scale Bracers|15|5 Steel Bar; 2 Heavy Grinding Stone each
175|185|Solid Grinding Stone|30–40|4 Solid Stone each
185|200|Heavy Mithril Gauntlet|15|6 Mithril Bar; 4 Mageweave Cloth each
200|210|Steel Plate Helm|10|14 Steel Bar; Solid Grinding Stone each
210|225|Mithril Coif|15|10 Mithril Bar; 6 Mageweave Cloth each
225|255|Thorium Belt / Bracers|Variable|Preliminary route; check current pattern thresholds
255|285|Thorium Boots|Variable|Preliminary: 20 Thorium Bar; 8 Rugged Leather; 4 Green Power Crystal each
285|300|Thorium Leggings|Variable|Preliminary: 26 Thorium Bar; 4 Red Power Crystal each`,
Mining:`1|65|Copper Vein / Poor Copper Vein|Gather|Starter zones
65|125|Tin Vein; Silver Vein (75)|Gather|Low-level hill and cave routes
125|175|Iron Deposit; Gold Vein (155)|Gather|Mid-level hills
175|245|Mithril Deposit; Truesilver (230)|Gather|Mountain ridges
245|275|Small Thorium Vein|Gather|High-level cliffs
275|300|Rich Thorium Vein|Gather|Heavy Thorium opens at 300`,
};
const professionInstructions={Alchemy:["Visit Glyx Brewright in Booty Bay for Nature Protection Potion before reaching 195. Preserve Fire Oil for the following batch rather than selling it. Elixir of Greater Defense is sold by a faction vendor.","Kor’geld (Horde)","Soolie Berryfizz (Alliance)"],Enchanting:["Train Artisan with Annora inside Uldaman before attempting skill 225. Carry the rods and materials needed for the subsequent stages so you can train and craft without another dungeon trip. Keep the runed rods as tools.","Armand is not an enchanting trainer; ask a capital guard for the enchanting trainer.","Betty Quin, Stormwind (53.0,73.7)"],Cooking:["Buy the Expert Cookbook and learn fish recipes from cooking or fishing vendors. At 225, bring 12 Giant Egg, 10 Zesty Clam Meat and 20 Alterac Swiss to Dirge Quikcleave in Gadgetzan for Clamlette Surprise. Then buy the Spotted Yellowtail recipe from Gikkix.","Zamja, Orgrimmar; Expert Cookbook: Wulan, Desolace (26.2,69.7)","Stephen Ryback, Stormwind; Expert Cookbook: Shandira, Ashenvale (49.5,67.1)"], 'First Aid':["Buy Expert First Aid - Under Wraps and manuals for Heavy Silk Bandage and Mageweave Bandage. At 225 complete Triage, prioritizing critically injured patients. Bring extra cloth to train the next bandage recipes during the same visit.","Expert book: Dustwallow Marsh; Triage: Arathi Highlands","Expert book: Deneb Walker, Arathi Highlands (27.0,58.8); Triage: Dustwallow Marsh"], Engineering:["Retain bolts, powders, frameworks and triggers; later recipes consume them. Train Artisan in Tanaris or Hyjal after 200. Do not buy all materials for yellow recipes before measuring your actual skill-up rate.","Ask the Orgrimmar engineering trainer for rank progression.","Sprite Jumpsprocket, Stormwind (61.9,30.6)"], Tailoring:["Save early bolts for subsequent crafts. At 240 compare the price of Runecloth Gloves with Brightcloth Cloak; acquire the pattern before buying its materials. Enchanting pairs well because unwanted gear can be disenchanted.","Use a capital tailoring trainer.","Use a capital tailoring trainer."],Leatherworking:["The Wild Leather Leggings recipe follows the Wild Leather Armor, Vest, Shoulders and Helmet quests. To skip this chain, make Nightscape Pants until 235 then Wicked Leather Gauntlets. Budget extra Rugged Leather for that alternative.","Karolek, Orgrimmar; Una, Thunder Bluff; Hahrana Ironhide, Feralas; Wicked Leather Gauntlets: Werg Thickblade, Tirisfal (83.2,69.6)","Simon Tanner, Stormwind; Telonis, Darnassus; Drakk Stonehand, Hinterlands; Wicked Leather Gauntlets: Leonard Porter, Western Plaguelands (43.0,84.2)"],Blacksmithing:["Keep grinding stones for later recipes. Train the Mithril Coif recipe in Booty Bay. The Thorium route beyond 225 is preliminary in the underlying guide; confirm the actual recipe threshold and materials before spending gold.","Save four Bronze Warhammers for On Iron Pauldrons if pursuing that chain.","Save four Runed Copper Belts for Gearing Redridge and six Golden Scale Bracers for The Origins of Smithing if pursuing those chains."],Mining:["Train Journeyman at skill 50. Keep Find Minerals active. Higher skill unlocks deposits but does not increase their loot. Compare ore prices against bars before smelting all your stock.","Start with copper in a Horde starter zone.","Gol'Bolar Quarry in Dun Morogh is a copper target; Night Elves can mine amber in Teldrassil caves or travel to Darkshore."]};
const professionBeforeLibrary=professions;
professions=function(){const path=professionPaths[state.prof];if(!path||state.pm!==0)return professionBeforeLibrary();let names=Object.keys(PROFS).filter(x=>x!=='Lockpicking'||state.cls==='Rogue');let [intro,h,a]=professionInstructions[state.prof];let rows=path.split('\n').map(r=>r.split('|'));let active=rows.find(r=>state.skill>=+r[0]&&state.skill<+r[1]);return card(state.prof+' workshop',p('Suggested pairing for '+state.cls+': '+CLASSES[state.cls].prof+'. You can browse any profession below.')+`<label>Profession <select onchange="profession(this.value)">${names.map(n=>`<option ${n===state.prof?'selected':''}>${n}</option>`).join('')}</select></label> <label>Current skill <input type="number" min="1" max="300" value="${state.skill}" onchange="skill(this.value)"></label>`,PROFS[state.prof][0])+buttons(['Leveling up','Recipes','Farming'],state.pm,'pm')+section('Preparation and trainers',p(intro)+p(state.faction==='Horde'?h:a)+p('Quantities are planning estimates; stop when the target is reached. Train the next rank before hitting its cap. Orange recipes generally grant a point; yellow and green recipes may need extra materials.'))+card('Your next step',p(active?`Skill ${state.skill}: work on ${active[2]} until ${active[1]}. ${active[4]||''}`:'You have reached the end of the listed route.'))+section('Full skill progression',`<div class="data-table"><table><thead><tr><th>Skill</th><th>Recipe / resource</th><th>Batch estimate</th><th>Materials / acquisition</th></tr></thead><tbody>${rows.map(r=>`<tr class="${r===active?'current-stage':''}"><td>${r[0]}–${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]||'Check recipe reagent panel before purchasing'}</td></tr>`).join('')}</tbody></table></div>`)+section('How to manage costs',p('Calculate the cost of the next ten skill points rather than the entire profession. Buy vendor components separately from auction materials. Retain intermediate products named in later recipes. Sell marketable finished items in small batches and keep enough gold for training, travel and repairs.'))};
