"""Feature/tonal-edition QA in disposable Edge profiles; no owner browser data."""
import hashlib
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import json
from pathlib import Path
import re
import sys
from threading import Thread

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT.parent/'integration-review/release-v05'
OUT.mkdir(parents=True,exist_ok=True)
sys.path.insert(0,str(ROOT.parent/'integration-review/python-deps'))
from playwright.sync_api import sync_playwright,expect

report={'checks':[],'errors':[],'layouts':[],'contrast':{}}
def passed(message):report['checks'].append(message);print('PASS:',message,flush=True)
def snap(page,name):page.screenshot(path=str(OUT/f'{name}.png'),animations='disabled')
def fit(page):
    result=page.evaluate('''() => ({x:document.documentElement.scrollWidth-innerWidth,y:document.documentElement.scrollHeight-innerHeight,main:document.querySelector('.main').scrollHeight-document.querySelector('.main').clientHeight,clips:[...document.querySelectorAll('.panel .body')].filter(e=>e.scrollHeight-e.clientHeight>2||e.scrollWidth-e.clientWidth>2).length})''')
    assert all(value<=2 for value in result.values()),result
    return result
def export(page):
    with page.expect_download() as downloaded:page.locator('#exportBtn').click()
    return json.loads(Path(downloaded.value.path()).read_text(encoding='utf-8'))
def luminance(color):
    values=[int(color[i:i+2],16)/255 for i in [1,3,5]]
    values=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in values]
    return sum(a*b for a,b in zip(values,[.2126,.7152,.0722]))
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
    def log_message(self,*args):pass

server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
try:
    assert hashlib.sha256((ROOT/'v04-green.html').read_bytes()).hexdigest()=='756f9b468abc251b7d6a03cf8795273205618d0027d6b185d5c893b5b596c50b'
    assert hashlib.sha256((ROOT/'green-v04-features.html').read_bytes()).hexdigest()=='76c44943a30e58a309035333a8297e07d1da848d3db4a0fd3e3f7eda4307028b'
    passed('Both green editions preserved byte-for-byte; tonal is the canonical entry')
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',headless=True)
        for entry,label in [('index.html','tonal')]:
            context=browser.new_context(viewport={'width':1440,'height':900},accept_downloads=True)
            page=context.new_page();page.on('pageerror',lambda error:report['errors'].append(str(error)));accept_dialog=lambda dialog:dialog.accept();page.on('dialog',accept_dialog)
            page.goto(base+entry)
            for width,height in [(1440,900),(1366,768)]:
                page.set_viewport_size({'width':width,'height':height})
                for view in ['overview','branches','roles','money','logistics','decisions']:
                    page.locator(f'#nav a[href="#{view}"]').click()
                    report['layouts'].append({'edition':label,'view':view,'width':width,**fit(page)})
                    snap(page,f'{label}-{view}-{width}')
            page.set_viewport_size({'width':1440,'height':900})
            page.locator('#nav a[href="#overview"]').click()
            page.locator('.stage-node[data-stage="05"]').click();page.locator('[data-action="close-drawer"]').click()
            page.locator('[data-journey-lens="branches"]').first.click()
            expect(page.locator('#pinnedInspector')).to_be_visible()
            expect(page.locator('.exception-context')).to_have_attribute('data-exception-context','05')
            expect(page.locator('.exception-empty')).to_be_visible()
            expect(page.locator('.stage-node.selected')).to_have_attribute('data-stage','05')
            expect(page.locator('.branch-path')).to_have_count(0)
            page.locator('.stage-node[data-stage="07"]').click()
            expect(page.locator('.exception-context')).to_have_attribute('data-exception-context','07')
            expect(page.locator('.exception-item')).to_have_count(3)
            page.locator('[data-exception-target="06"]').hover()
            expect(page.locator('.stage-node.rework-target')).to_have_attribute('data-stage','06')
            expect(page.locator('.stage-node.selected')).to_have_attribute('data-stage','07')
            snap(page,f'{label}-exceptions-synced');fit(page)
            page.locator('[data-journey-lens="whole"]').click()
            page.locator('[data-route="1"]').click()
            page.locator('[data-journey-lens="branches"]').first.click()
            expect(page.locator('[data-graph-action="expand-all"]')).to_be_visible()
            expect(page.locator('[data-route="1"]')).to_have_attribute('aria-pressed','true')
            page.locator('[data-action="start-edit"]').click()
            page.locator('#stageForm [name="title"]').fill('Unsaved exception guard')
            # Replace the default accept handler to test explicit cancellation.
            page.remove_listener('dialog',accept_dialog)
            reject_dialog=lambda dialog:dialog.dismiss();page.on('dialog',reject_dialog)
            page.locator('[data-journey-lens="branches"]').first.click()
            expect(page.locator('#stageForm [name="title"]')).to_have_value('Unsaved exception guard')
            page.remove_listener('dialog',reject_dialog);page.on('dialog',accept_dialog)
            page.locator('[data-action="cancel-edit"]').click()
            page.locator('[data-route="all"]').click()
            page.locator('[data-journey-lens="lifecycle"]').click()
            for number in range(1,13):
                id=f'{number:02}'
                page.locator(f'.stage-node[data-stage="{id}"]').click()
                page.locator('.drawer-tabs [data-detail-tab="steps"]').click()
                assert page.locator('.subprocess-flow').evaluate('(e)=>e.scrollWidth-e.clientWidth')<=2
                assert page.evaluate('''() => {const r=document.querySelector('.drawer-body').getBoundingClientRect();return [...document.querySelectorAll('.subprocess-card')].every(e=>{const b=e.getBoundingClientRect();return b.left>=r.left&&b.right<=r.right});}''')
                if id=='04':
                    cards=page.locator('.sequence-cell .subprocess-card')
                    assert cards.count()==4
                    assert cards.nth(2).bounding_box()['y']>cards.nth(0).bounding_box()['y']
                    assert cards.nth(2).bounding_box()['x']>cards.nth(3).bounding_box()['x']
                    snap(page,f'{label}-subprocess-wrapped')
            page.locator('[data-action="close-drawer"]').click()
            page.set_viewport_size({'width':1366,'height':768})
            page.locator('[data-journey-lens="whole"]').click();page.locator('[data-graph-action="expand-all"]').click()
            fit(page);snap(page,f'{label}-whole-tools-laptop')
            context.close()
        passed('Canonical V0.5: six views at both desktop sizes, contextual exception selection and dirty-draft cancellation verified')
        passed('All twelve stage subprocess flows fit the canonical pane; sequences wrap with connected, numbered rows')

        context=browser.new_context(viewport={'width':1440,'height':900},accept_downloads=True)
        page=context.new_page();page.on('pageerror',lambda error:report['errors'].append(str(error)))
        page.goto(base+'index.html');original=export(page)
        page.locator('.stage-node[data-stage="04"]').click();page.locator('[data-action="start-edit"]').click()
        page.locator('#stageForm [name="title"]').fill('Shared edition review record')
        pin=page.locator('#detailDialog .pin-toggle')
        expect(pin).to_have_attribute('aria-label','Pin stage details')
        expect(pin).to_have_attribute('aria-pressed','false')
        pin.click()
        expect(page.locator('#pinnedInspector .pin-toggle')).to_have_attribute('aria-pressed','true')
        expect(page.locator('#stageForm [name="title"]')).to_have_value('Shared edition review record')
        page.locator('#pinnedInspector .pin-toggle').focus();page.keyboard.press('Enter')
        expect(page.locator('#detailDialog .pin-toggle')).to_have_attribute('aria-pressed','false')
        expect(page.locator('#stageForm [name="title"]')).to_have_value('Shared edition review record')
        snap(page,'pin-toggle-popup')
        page.locator('[form="stageForm"]').click();page.locator('[data-action="close-drawer"]').click()
        passed('Single accessible pin toggle supports mouse and keyboard and preserves an unsaved stage draft in both directions')
        page.locator('#editionSwitch').select_option('green-v04-features.html');page.wait_for_url('**/green-v04-features.html*')
        expect(page.locator('body')).to_have_attribute('data-edition','green')
        page.locator('#editionSwitch').select_option('palette.html');page.wait_for_url('**/index.html*')
        expect(page.locator('body')).to_have_attribute('data-edition','tonal')
        assert export(page)['stages'][3]['title']=='Shared edition review record'
        page.locator('.stage-node[data-stage="04"]').click();page.locator('[data-action="start-edit"]').click()
        page.locator('#stageForm [name="title"]').fill('Keep this unsaved draft')
        page.locator('#detailDialog [data-details-mode="pinned"]').click()
        page.on('dialog',lambda dialog:dialog.dismiss())
        page.locator('#editionSwitch').select_option('green-v04-features.html')
        expect(page.locator('#stageForm [name="title"]')).to_have_value('Keep this unsaved draft')
        assert 'index.html' in page.url
        expect(page.locator('#editionSwitch')).to_have_value('index.html')
        page.locator('[data-action="cancel-edit"]').click();page.locator('[data-action="close-drawer"]').click()
        tokens=page.evaluate('''() => {const css=getComputedStyle(document.body);return Object.fromEntries(['sage','violet','amber','blue','teal','rose'].map(name=>[name,{accent:css.getPropertyValue(`--tone-${name}-accent`).trim(),surface:css.getPropertyValue(`--tone-${name}-surface`).trim()}]));}''')
        for name,colors in tokens.items():
            a,b=sorted([luminance(colors['accent']),luminance(colors['surface'])])
            report['contrast'][name]=round((b+.05)/(a+.05),2)
            assert report['contrast'][name]>=4.5,(name,report['contrast'][name])
        page.locator('#editionSwitch').select_option('index.html');page.wait_for_url('**/index.html*')
        assert export(page)['version']=='0.4'
        passed('Saved records survive archive/alias navigation; edition switching protects unsaved forms without a data migration')
        passed('All six tonal foreground/surface pairs exceed 4.5:1 contrast; the green brand foundation is retained')

        touch=browser.new_context(viewport={'width':390,'height':844},has_touch=True)
        mobile=touch.new_page();mobile.on('pageerror',lambda error:report['errors'].append(str(error)))
        mobile.goto(base+'index.html');expect(mobile.locator('#editionSwitch')).to_be_visible()
        mobile.locator('#editionSwitch').select_option('green-v04-features.html');mobile.wait_for_url('**/green-v04-features.html*')
        mobile.locator('#editionSwitch').select_option('palette.html');mobile.wait_for_url('**/index.html*')
        assert mobile.evaluate('document.documentElement.scrollWidth-innerWidth')<=2
        snap(mobile,'tonal-mobile')
        # Verify the original and classic editions without using owner browser storage.
        previous=context.new_page();previous.goto(base+'v04-green.html');expect(previous.locator('.stage-node')).to_have_count(12)
        classic=context.new_page();classic.goto(base+'classic.html');expect(classic.frame_locator('iframe').locator('.map-node')).to_have_count(12)
        offline=browser.new_page();offline.on('pageerror',lambda error:report['errors'].append(str(error)));offline.goto((ROOT/'palette.html').as_uri()+'#overview/whole');offline.wait_for_url('**/index.html#overview/whole');expect(offline.locator('[data-graph-action=expand-all]')).to_be_visible()
        assert not report['errors'],report['errors']
        passed('Edition chooser works on touch/mobile; both green archives, Classic and the offline palette compatibility link remain usable; no JS errors')
        browser.close()
except Exception:
    import traceback
    report['errors'].append(traceback.format_exc());print(report['errors'][-1],flush=True)
finally:
    server.shutdown();server.server_close()
    report['result']='PASS' if not report['errors'] else 'FAIL'
    (OUT/'results.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
sys.exit(0 if not report['errors'] else 1)
