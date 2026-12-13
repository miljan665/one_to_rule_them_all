const SPEC_ICONS={
  Warlock:{Affliction:'spell_shadow_deathcoil',Demonology:'spell_shadow_metamorphosis',Destruction:'spell_shadow_rainoffire'},
  Warrior:{Arms:'ability_warrior_savageblow',Fury:'ability_racial_avatar',Protection:'ability_warrior_defensivestance'},
  Mage:{Arcane:'spell_holy_magicalsentry',Fire:'spell_fire_flamebolt',Frost:'spell_frost_frostbolt02'},
  Shaman:{Elemental:'spell_nature_lightning',Enhancement:'spell_nature_lightningshield',Restoration:'spell_nature_healingwavegreater'},
  Paladin:{Holy:'spell_holy_holybolt',Protection:'spell_holy_devotionaura',Retribution:'spell_holy_auraoflight'},
  Priest:{Discipline:'spell_holy_powerwordshield',Holy:'spell_holy_guardianspirit',Shadow:'spell_shadow_shadowwordpain'},
  Druid:{Balance:'spell_nature_starfall', 'Feral DPS':'ability_druid_catform', 'Feral Tank':'ability_racial_bearform', Restoration:'spell_nature_healingtouch'},
  Hunter:{'Beast Mastery':'ability_hunter_bestialdiscipline',Marksmanship:'ability_marksmanship',Survival:'ability_hunter_swiftstrike'},
  Rogue:{Assassination:'ability_rogue_eviscerate',Combat:'ability_backstab',Subtlety:'ability_stealth'}
};
function specIconName(cls,specName){return SPEC_ICONS[cls]?.[specName]||ci(cls)}
function selectorButtonMarkup({iconName,label,meta,active,onclick,extraClass=''}){
  return `<button class="icon-choice ${active?'active selected':''} ${extraClass}" onclick="${esc(onclick)}" aria-pressed="${active?'true':'false'}" type="button">${icon(iconName)}<b>${esc(label)}</b>${meta?`<small>${esc(meta)}</small>`:''}</button>`;
}
function specSelectorMarkup(){
  const cls=CLASSES[state.cls]; if(!cls) return '';
  return `<div class="selector-shell"><div class="selector-label">Specialization</div><div class="icon-selector spec-selector">${cls.specs.map((v,i)=>selectorButtonMarkup({iconName:specIconName(state.cls,v[0]),label:v[0],meta:v[1],active:i===state.spec,onclick:`spec(${i})`})).join('')}</div></div>`;
}
function professionSelectorMarkup(){
  const names=Object.keys(PROFS).filter(x=>x!=='Lockpicking'||state.cls==='Rogue');
  return `<div class="selector-shell selector-shell-inline"><div class="selector-label">Profession</div><div class="icon-selector profession-selector">${names.map(name=>selectorButtonMarkup({iconName:PROFS[name][0],label:name,meta:null,active:name===state.prof,onclick:`profession(${JSON.stringify(name)})`,extraClass:'compact'})).join('')}</div></div>`;
}
function applyCosmeticUpgrades(){
  document.body.dataset.class=(state.cls||'').toLowerCase();
  const heroSelect=root.querySelector('.hero label select');
  if(heroSelect){
    const label=heroSelect.closest('label');
    if(label) label.outerHTML=specSelectorMarkup();
  }
  root.querySelectorAll('select[onchange="profession(this.value)"]').forEach(sel=>{
    const label=sel.closest('label');
    if(label && !label.previousElementSibling?.classList?.contains('selector-shell')) label.outerHTML=professionSelectorMarkup();
  });
  root.querySelectorAll('.nav button, .subnav button, .guide-button, .gear-tile, .choice, .card, details, .hero, .resource, .guide-section, .notice, #sheet-item').forEach(el=>el.classList.add('ornate'));
}
const renderBeforeCosmetics=render;
render=function(){renderBeforeCosmetics();applyCosmeticUpgrades();}
const chooseBeforeCosmetics=choose;
choose=function(){chooseBeforeCosmetics();applyCosmeticUpgrades();}
const startBeforeCosmetics=start;
start=function(){startBeforeCosmetics();applyCosmeticUpgrades();}
