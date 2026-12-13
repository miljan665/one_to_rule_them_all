from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1280,'height':800}); errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('https://**/*',lambda r:r.abort())
 from pathlib import Path
 import re
 base=Path(__file__).resolve().parents[1]; html=(base/'index.html').read_text(); scripts=re.findall(r'<script defer src="([^"]+)"></script>',html); html=re.sub(r'<script defer src="[^"]+"></script>','',html).replace('<link rel="stylesheet" href="style.css">','<style>'+ (base/'style.css').read_text()+'</style>'); page.set_content(html,wait_until='domcontentloaded');
 for script in scripts: page.add_script_tag(content=(base/script).read_text())
 page.get_by_role('button',name='Horde',exact=False).first.click()
 page.locator('.choices .choice').first.click(); page.locator('.choices .choice:not([disabled])').last.click(); page.get_by_role('button',name='Confirm character',exact=False).click()
 print('entered',page.evaluate('state.cls'))
 result=page.evaluate('''()=>{let c=0,missing=[],slots=0;for(const faction of ['Alliance','Horde'])for(const cls of Object.keys(CLASSES)){state.faction=faction;state.cls=cls;state.race=Object.keys(RACES[faction])[0];for(let spec=0;spec<CLASSES[cls].specs.length;spec++){state.spec=spec;for(let tab=0;tab<8;tab++){state.tab=tab;try{render();c++;if(tab===3){let rows=document.querySelectorAll('#gear-owned-count');if(!rows.length)missing.push(cls+' '+spec+' gear');else slots+=document.querySelectorAll("[data-tier-slot]").length;if(document.querySelectorAll("[data-tier-slot]").length!==34)missing.push(cls+" "+spec+" tier sheets");}if(tab===2&&!document.querySelector('[data-talent-link]'))missing.push(cls+' talent link');}catch(e){missing.push(cls+' '+spec+' '+tab+' '+e.message)}}}}let pro=0;state.tab=6;for(let prof of Object.keys(PROFS).filter(x=>x!=='Lockpicking'))for(let pm=0;pm<3;pm++){state.prof=prof;state.pm=pm;try{render();pro++}catch(e){missing.push(prof+' '+pm+' '+e.message)}}return {views:c,slots,professionViews:pro,missing}}''')
 print(json.dumps(result));print('errors',errors)
 page.set_viewport_size({'width':390,'height':844});page.evaluate('state.tab=3;render()'); print('mobile widths',page.evaluate('[document.documentElement.scrollWidth, innerWidth]'))
 page.evaluate("state.tab=3;render();tierSelect(0,0);tierOwn(0,0,true)")
 assert page.locator('[data-tier-slot]').count()==34
 assert page.locator('[data-tier-slot="0:0"]').evaluate("e=>e.classList.contains('owned')")
 assert page.locator('#tier-detail-0 input').is_checked()
 page.evaluate("state.tab=6;state.prof='Alchemy';state.pm=1;render()")
 assert page.locator('[data-prof-resource]').count()>=3
 page.evaluate("state.tab=4;state.raid=1;render()")
 assert page.locator('img[src$="ability_racial_bearform.jpg"]').count()>=1
 page.evaluate("state.tab=2;render()")
 assert 'Stat priorities' in page.locator('#app').inner_text()
 page.evaluate("state.faction='Horde';state.race='Tauren';state.cls='Shaman';state.spec=0;state.tab=3;render();tierSelect(0,2);tierSelect(1,2)")
 assert 'Gyth' in page.locator('#tier-detail-0').inner_text()
 assert 'Pauldrons of Elements' in page.locator('#tier-detail-0').inner_text()
 assert 'Quest exchange' in page.locator('#tier-detail-1').inner_text()
 page.evaluate('tierOwn(0,2,true)')
 assert page.locator('#tier-detail-0 input').is_checked()
 assert not page.locator('#tier-detail-1 input').is_checked()
 page.evaluate('tierSelect(0,1);tierSelect(1,1);tierOwn(0,1,true)')
 assert page.locator('#tier-detail-0 input').is_checked() and page.locator('#tier-detail-1 input').is_checked()
 print('Tier 0 and 0.5 source separation, independent tier progress and shared non-set progress passed')
 print('New gear controls, recipe links, bear icon reference, stat sections passed')
 page.evaluate("start()")
 assert page.locator('h1').inner_text()=='One to rule them all!'
 for faction_name in ['Alliance','Horde']:
  page.evaluate(f"faction('{faction_name}')")
  assert page.locator('.choices img[src="assets/skyborne.webp"]').count()==1
 page.evaluate("state.faction='Horde';state.race='Orc';state.cls='Warlock';state.spec=0;state.tab=2;render()")
 assert page.locator('[data-rotation-link]').count()==1
 assert 'How to practice and improve' in page.locator('#app').inner_text()
 page.evaluate("state.tab=3;render()")
 assert page.locator('.gear-figure svg').count()==0
 assert page.locator('[data-tier-slot]').count()==34
 assert page.locator('.guide-section').filter(has_text='Alternative equipment').locator('a.guide-button').count()>=1
 for f in range(4):
  page.evaluate(f"state.tab=5;state.farm={f};render()")
  assert page.locator('[data-farm-resource]').count()>=2
 print('New title, both Skyborne paths, rotation buttons, gear silhouette removal, alternative equipment and four farming link sections passed')
 page.evaluate("state.cls='Shaman';state.faction='Horde';state.race='Tauren';state.tab=6;state.prof='Alchemy';state.pm=0;render()")
 page.set_viewport_size({"width":1280,"height":800}); page.set_default_timeout(3000)
 page.emulate_media(reduced_motion="reduce")
 names=page.evaluate("Object.keys(PROFS).filter(x=>x!=='Lockpicking')")
 for mode in range(3):
  page.locator('.subnav button').nth(mode).click()
  for name in names:
   page.locator('.profession-selector button').filter(has=page.get_by_text(name,exact=True)).click()
   assert page.evaluate('state.prof')==name, name
   assert page.evaluate('state.pm')==mode
   assert page.locator('.profession-selector button[aria-pressed="true"]').inner_text()==name
   assert 'Suggested pairing for Shaman: Herbalism + Alchemy' in page.locator('#app').inner_text()
 assert not errors, errors
 print('36 real profession icon clicks across all three modes passed')
 page.set_viewport_size({'width':390,'height':844})
 result=page.evaluate("""()=>{let checked=0;for(const faction of ['Alliance','Horde'])for(const cls of Object.keys(CLASSES)){state.faction=faction;state.cls=cls;state.race=Object.keys(RACES[faction])[0];state.tab=3;for(let i=0;i<CLASSES[cls].specs.length;i++){state.spec=i;render();for(const t of [0,1])for(const [j,r] of tierTargets(t).entries()){const e=document.querySelector(`[data-tier-slot='${t}:${j}']`);if(!e||e.hasAttribute('title')||!e.textContent.includes(r.name)|| (r.name!=='—'&&!e.querySelector('.gear-source')?.textContent.includes(r.source.replace(/ • /g,' - '))))throw Error(cls+' '+i+' '+t+' '+j);checked++;}if(document.documentElement.scrollWidth>innerWidth)throw Error('mobile overflow '+cls);}}return checked;}""")
 print('Visible gear sources checked:',result)
 assert not errors,errors
 b.close()
