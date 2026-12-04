"""Browser verification of the offline build. Requires Playwright and Edge.

Test dependencies may be installed outside the repo. Use --render-only for QA
screenshots without interaction tests. All edits live in disposable contexts.
"""
import argparse
import hashlib
import json
import re
from pathlib import Path
import subprocess
import sys

parser=argparse.ArgumentParser()
parser.add_argument('--render-only', action='store_true')
parser.add_argument('--output', type=Path)
args=parser.parse_args()
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT.parent/'integration-review'/'python-deps'))
from playwright.sync_api import sync_playwright, expect

OUT=args.output or ROOT.parent/'integration-review'/'phase2'
OUT.mkdir(parents=True,exist_ok=True)
report={'checks':[], 'layouts':[], 'errors':[]}
def passed(name):
    report['checks'].append(name)
    print('PASS:',name,flush=True)

def export(page):
    with page.expect_download() as downloaded:
        page.locator('#exportBtn').click()
    return json.loads(Path(downloaded.value.path()).read_text(encoding='utf-8'))

def import_data(page,data):
    page.locator('#importFile').set_input_files({'name':'test.json','mimeType':'application/json','buffer':json.dumps(data).encode()})

def nav(page,name):
    page.locator(f'#nav a[href="#{name}"]').click()
    expect(page.locator(f'#nav a[href="#{name}"]')).to_have_attribute('aria-current','page')

def close(page):
    page.locator('[data-action="close-drawer"]').click()
    expect(page.locator('#detailDialog')).not_to_be_visible()

try:
    # Exact baseline preservation and unchanged business data.
    for relative in ['index.html','assets/styles.css','src/app.js','src/blueprint-data.js']:
        expected=subprocess.check_output(['git','show',f'cd5ea46:{relative}'],cwd=ROOT)
        archived=(ROOT/'archive/v0.3'/relative).read_bytes()
        # Git checkout can normalize CRLF; compare normalized bytes.
        assert expected.replace(b'\r\n',b'\n')==archived.replace(b'\r\n',b'\n'),relative
    assert (ROOT/'src/blueprint-data.js').read_bytes()==(ROOT/'archive/v0.3/src/blueprint-data.js').read_bytes()
    assert hashlib.sha256((ROOT/'assets/genesyslabs-logo.png').read_bytes()).digest()==hashlib.sha256(Path(r'D:\work\GenesysLabs\Genesys Green Centred.png').read_bytes()).digest()
    passed('V0.3 runtime archived; original business data and supplied logo preserved')
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',headless=True)
        context=browser.new_context(viewport={'width':1440,'height':900},accept_downloads=True)
        page=context.new_page()
        page.on('pageerror',lambda error:report['errors'].append(str(error)))
        page.on('dialog',lambda dialog:dialog.accept())
        page.goto((ROOT/'index.html').as_uri(),wait_until='load')
        expect(page.locator('.stage-node')).to_have_count(12)
        passed('Standalone file opens offline with inline branding and twelve stages')
        views=['overview','branches','roles','money','logistics','decisions']
        for width,height in [(1440,900),(1366,768)]:
            page.set_viewport_size({'width':width,'height':height})
            for view in views:
                nav(page,view)
                page.screenshot(path=str(OUT/f'{view}-{width}.png'),animations='disabled')
                layout=page.evaluate('''() => ({pageX:document.documentElement.scrollWidth-innerWidth,pageY:document.documentElement.scrollHeight-innerHeight,main:document.querySelector('.main').scrollHeight-document.querySelector('.main').clientHeight,clips:[...document.querySelectorAll('.panel .body')].filter(e=>e.scrollHeight-e.clientHeight>2||e.scrollWidth-e.clientWidth>2).map(e=>({label:e.closest('.panel').querySelector('h2')?.textContent,x:e.scrollWidth-e.clientWidth,y:e.scrollHeight-e.clientHeight}))})''')
                report['layouts'].append({'view':view,'width':width,**layout})
                if view=='overview':
                    assert page.evaluate('''() => {const r=document.querySelector('#flowViewport').getBoundingClientRect();return [...document.querySelectorAll('.stage-node')].every(e=>{const b=e.getBoundingClientRect();return b.top>=r.top-2&&b.bottom<=r.bottom+2&&b.left>=r.left-2&&b.right<=r.right+2})}'''), 'A lifecycle node is clipped by the viewport.'
        (OUT/'render-results.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
        if not args.render_only:
            assert all(x['pageX']<=2 and x['pageY']<=2 and x['main']<=2 and not x['clips'] for x in report['layouts']),report['layouts']
            passed('Six views fit 1440x900 and 1366x768 without document or panel-body overflow')
            page.set_viewport_size({'width':1440,'height':900})
            nav(page,'overview')
            initial=export(page)
            assert initial['version']=='0.4' and len(initial['stages'])==12
            old=context.new_page()
            old.on('dialog',lambda dialog:dialog.accept())
            old.goto((ROOT/'archive/v0.3/index.html').as_uri())
            legacy=export(old)
            assert initial['stages']==legacy['stages']
            passed('Default V0.4 data exactly matches archived V0.3 exported stages')
            for id in [f'{n:02}' for n in range(1,13)]:
                page.locator(f'.stage-node[data-stage="{id}"]').click()
                expect(page.locator('#drawerTitle')).to_have_text(next(s['title'] for s in initial['stages'] if s['id']==id))
                close(page)
            passed('All twelve stage detail drawers open and close correctly')
            page.locator('.stage-node[data-stage="05"]').click()
            page.locator('[data-detail-tab="edit"]').click()
            page.screenshot(path=str(OUT/'drawer-edit-1440.png'),animations='disabled')
            page.locator('#stageForm [name="title"]').fill('Discarded title')
            page.locator('[data-action="cancel-edit"]').click()
            expect(page.locator('#drawerTitle')).not_to_have_text('Discarded title')
            page.locator('[data-action="start-edit"]').click()
            page.locator('#stageForm [name="title"]').fill('Reviewed test phase')
            page.locator('#stageForm [name="status"]').select_option('needs_review')
            page.locator('[data-edit-pane="custom"]').click()
            page.locator('[data-action="add-field"]').click()
            page.locator('[data-custom-label="0"]').fill('Workshop reference')
            page.locator('[data-custom-value="0"]').fill('<script>plain text</script> & notes')
            page.locator('[form="stageForm"]').click()
            expect(page.locator('#drawerTitle')).to_have_text('Reviewed test phase')
            expect(page.locator('.custom-value p')).to_have_text('<script>plain text</script> & notes')
            close(page)
            edited=export(page)
            assert edited['stages'][4]['customFields'][0]['label']=='Workshop reference'
            page.reload()
            assert export(page)['stages']==edited['stages']
            old.reload()
            assert export(old)['stages']==legacy['stages']
            passed('Stage editing, cancel, cross-tab draft, custom fields, safe text and separate V0.3 storage')
            page.locator('.stage-node[data-stage="05"]').click()
            page.locator('[data-detail-tab="edit"]').click()
            page.locator('[data-edit-pane="custom"]').click()
            page.locator('[data-custom-label="0"]').fill('Renamed field')
            page.locator('[form="stageForm"]').click()
            expect(page.locator('.custom-value strong')).to_have_text('Renamed field')
            page.locator('[data-action="start-edit"]').click()
            page.locator('[data-edit-pane="custom"]').click()
            page.locator('[data-remove-field="0"]').click()
            page.locator('[form="stageForm"]').click()
            expect(page.locator('.custom-values')).to_have_count(0)
            passed('Custom fields can be renamed and removed')
            page.locator('.drawer-tabs [data-detail-tab="steps"]').click()
            page.locator('[data-subprocess-view="list"]').click()
            before_count=page.locator('.substep').count()
            page.locator('[data-action="add-step"]').click()
            page.locator('#stepForm [name="title"]').fill('Unsaved subprocess')
            page.locator('[data-action="cancel-step"]').click()
            expect(page.locator('.substep')).to_have_count(before_count)
            page.locator('[data-action="add-step"]').click()
            page.locator('#stepForm [name="title"]').fill('New tested subprocess')
            page.locator('#stepForm [name="owner"]').fill('Workshop owner')
            page.locator('#stepForm [name="detail"]').fill('Test detail')
            page.locator('[form="stepForm"]').click()
            expect(page.locator('.substep')).to_have_count(before_count+1)
            page.locator(f'[data-edit-step="{before_count}"]').click()
            page.locator('#stepForm [name="title"]').fill('Updated subprocess')
            page.locator('[form="stepForm"]').click()
            expect(page.locator('.substep h4').last).to_have_text('Updated subprocess')
            page.locator(f'[data-edit-step="{before_count}"]').click()
            page.locator('[data-action="delete-step"]').click()
            expect(page.locator('.substep')).to_have_count(before_count)
            close(page)
            passed('Subprocess add, edit, cancel and remove')
            final=export(page)
            with page.expect_event('dialog'):
                import_data(page,legacy)
            expect(page.locator('#toast')).to_contain_text('Blueprint imported')
            assert export(page)['stages']==legacy['stages']
            with page.expect_event('dialog'):
                import_data(page,final)
            expect(page.locator('#toast')).to_contain_text('Blueprint imported')
            assert export(page)['stages']==final['stages']
            page.reload()
            assert export(page)['stages']==final['stages']
            invalid={**legacy,'stages':legacy['stages'][:-1]}
            import_data(page,invalid)
            expect(page.locator('#toast')).to_contain_text('Import failed')
            assert export(page)['stages']==final['stages']
            passed('V0.3 import, V0.4 roundtrip, reload persistence and invalid-import rejection')
            page.locator('#zoomFit').click();fit_value=page.locator('#zoomVal').inner_text()
            page.locator('#zoomIn').click();expect(page.locator('#zoomVal')).not_to_have_text(fit_value)
            page.locator('#zoomFit').click();expect(page.locator('#zoomVal')).to_have_text(fit_value)
            viewport=page.locator('#flowViewport').bounding_box();x,y=viewport['x']+18,viewport['y']+18
            before=page.locator('#flowSurface').get_attribute('style')
            page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+30,y+20,steps=4);page.mouse.up()
            assert page.locator('#flowSurface').get_attribute('style')!=before
            page.mouse.wheel(0,-200);expect(page.locator('#zoomVal')).not_to_have_text(fit_value)
            page.locator('#zoomFit').click()
            page.locator('#focusCanvas').click();expect(page.locator('body')).to_have_class('focus-mode')
            page.locator('#focusCanvas').click();expect(page.locator('body')).not_to_have_class('focus-mode')
            page.locator('[data-route="1"]').click();expect(page.locator('.stage-node[data-stage="09"]')).to_have_class(re.compile(r'\bdimmed\b'))
            passed('Zoom, pan, fit, focus and software route filter')
            nav(page,'money')
            page.locator('[data-contract="software"]').click()
            for model in ['referral','reseller','joint']:
                page.locator(f'[data-software="{model}"]').click()
                expect(page.locator(f'[data-software="{model}"]')).to_have_attribute('aria-pressed','true')
                assert page.locator('.body').evaluate('(e)=>e.scrollHeight-e.clientHeight')<=2
            page.screenshot(path=str(OUT/'software-joint-1440.png'),animations='disabled')
            nav(page,'logistics')
            for mode in ['staging','direct','returns']:
                page.locator(f'[data-shipping="{mode}"]').click()
                expect(page.locator('.flow-card')).to_have_count(4)
            nav(page,'branches');expect(page.locator('.route-row')).to_have_count(4)
            page.locator('.route-step').first.click();expect(page.locator('#detailDialog')).to_be_visible();close(page)
            nav(page,'roles');page.locator('.named-stage').first.click();expect(page.locator('#detailDialog')).to_be_visible();close(page)
            nav(page,'decisions');page.locator('#questionStage').select_option('05');expect(page.locator('.queue-item')).to_have_count(len(final['stages'][4]['questions']))
            page.locator('[data-action="clear-questions"]').click();page.locator('.pagination button').last.click();expect(page.locator('.queue-footer p')).to_contain_text('Showing 6')
            page.locator('#search').fill('zzzz-unmatched');expect(page.locator('.queue-item')).to_have_count(0)
            page.locator('#search').fill('');nav(page,'overview')
            page.keyboard.press('/');expect(page.locator('#search')).to_be_focused()
            page.locator('#search').fill('NDA');expect(page.locator('#searchResults')).to_be_visible()
            page.locator('#searchResults button').first.click();expect(page.locator('#detailDialog')).to_be_visible()
            page.keyboard.press('Escape');expect(page.locator('#detailDialog')).not_to_be_visible()
            passed('Commercial alternatives, both shipments/RMA, linked views, decision filters/pagination, search and Escape')
            page.locator('#search').fill('')
            page.set_viewport_size({'width':390,'height':844});nav(page,'overview');page.screenshot(path=str(OUT/'mobile-390.png'),animations='disabled')
            assert page.evaluate('document.documentElement.scrollWidth-innerWidth')<=2
            page.set_viewport_size({'width':900,'height':800});nav(page,'branches');page.screenshot(path=str(OUT/'tablet-900.png'),animations='disabled')
            assert page.evaluate('document.documentElement.scrollWidth-innerWidth')<=2
            passed('Mobile/tablet layouts have no horizontal document overflow')
            # Legacy browser edits are restored without overwriting their key.
            migration=browser.new_context(viewport={'width':1440,'height':900},accept_downloads=True)
            migrated=migration.new_page()
            migrated.goto((ROOT/'index.html').as_uri())
            legacy_edit=json.loads(json.dumps(legacy['stages']))
            legacy_edit[0]['notes']='Existing V0.3 workshop edit'
            migrated.evaluate('(stages)=>{localStorage.removeItem("genesyslabs-operating-blueprint-v04");localStorage.setItem("genesyslabs-operating-blueprint-v02",JSON.stringify(stages))}',legacy_edit)
            migrated.reload()
            assert export(migrated)['stages']==legacy_edit
            expect(migrated.locator('#saveStatus')).to_contain_text('Restored V0.3')
            migration.close()
            passed('Existing V0.3 browser edits restore into V0.4 without an automatic overwrite')
            failure=browser.new_context(viewport={'width':1440,'height':900},accept_downloads=True)
            failure.add_init_script('Storage.prototype.setItem=function(){throw new DOMException("Test storage full","QuotaExceededError")}')
            failed=failure.new_page();failed.goto((ROOT/'index.html').as_uri())
            failed.locator('.stage-node[data-stage="01"]').click();failed.locator('[data-detail-tab="edit"]').click()
            failed.locator('#stageForm [name="title"]').fill('Unsaved but exportable')
            failed.locator('[form="stageForm"]').click()
            expect(failed.locator('#saveStatus')).to_contain_text('Not saved')
            failed.locator('[data-action="close-drawer"]').click()
            assert export(failed)['stages'][0]['title']=='Unsaved but exportable'
            failure.close()
            passed('Storage failure is shown truthfully and in-memory edits remain exportable')
            assert not report['errors'],report['errors']
            passed('No JavaScript page errors during offline layout and interaction suite')
        context.close();browser.close()
except Exception:
    import traceback
    report['errors'].append(traceback.format_exc())
    print(report['errors'][-1],flush=True)
finally:
    report['result']='PASS' if not report['errors'] else 'FAIL'
    (OUT/'results.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
sys.exit(0 if not report['errors'] else 1)
