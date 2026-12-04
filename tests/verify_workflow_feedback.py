"""Focused tests for workflow feedback: pinning, graph expansion and role notes."""
import json
import re
from pathlib import Path
import sys

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT.parent/'integration-review'/'workflow-feedback'
OUT.mkdir(parents=True,exist_ok=True)
sys.path.insert(0,str(ROOT.parent/'integration-review'/'python-deps'))
from playwright.sync_api import sync_playwright,expect

report={'checks':[],'errors':[]}
def passed(name):report['checks'].append(name);print('PASS:',name,flush=True)
def nav(page,view):
    page.locator(f'#nav a[href="#{"overview" if view=="process" else view}"]').click()
    if view in ['overview','process']:
        page.locator(f'[data-journey-lens="{"whole" if view=="process" else "lifecycle"}"]').click()
def export(page):
    with page.expect_download() as downloaded:page.locator('#exportBtn').click()
    return json.loads(Path(downloaded.value.path()).read_text(encoding='utf-8'))
def snap(page,name):page.screenshot(path=str(OUT/f'{name}.png'),animations='disabled')
def check_fit(page):
    result=page.evaluate('''() => ({x:document.documentElement.scrollWidth-innerWidth,y:document.documentElement.scrollHeight-innerHeight,main:document.querySelector('.main').scrollHeight-document.querySelector('.main').clientHeight})''')
    assert all(v<=2 for v in result.values()),result

try:
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',headless=True)
        context=browser.new_context(viewport={'width':1440,'height':900},accept_downloads=True)
        page=context.new_page();page.on('pageerror',lambda error:report['errors'].append(str(error)));page.on('dialog',lambda dialog:dialog.accept())
        page.goto((ROOT/'index.html').as_uri())
        initial=export(page)
        assert page.locator('.workflow-edges .conditional').count()==2
        expect(page.locator('.node-summary')).to_have_count(12)
        assert page.locator('#flowViewport').evaluate('(e)=>getComputedStyle(e).backgroundImage')!='none'
        snap(page,'journey-canvas');check_fit(page)
        passed('Dotted canvas, twelve descriptions, arrows and explicit conditional bypasses')

        # Whole process is a Journey mode: route filters, controls and browser history agree.
        expect(page.locator('#nav a')).to_have_count(6)
        expect(page.locator('#nav a[href="#process"]')).to_have_count(0)
        page.locator('[data-route="1"]').click()
        page.locator('[data-journey-lens="whole"]').click()
        expect(page.locator('#nav a[href="#overview"]')).to_have_attribute('aria-current','page')
        assert page.url.endswith('#overview/whole')
        expect(page.locator('[data-route="1"]')).to_have_attribute('aria-pressed','true')
        page.locator('[data-graph-action="expand-all"]').click()
        for route in ['0','1','2','3','all']:
            page.locator(f'[data-route="{route}"]').click()
            expect(page.locator('[data-journey-lens="whole"]')).to_have_attribute('aria-pressed','true')
            expect(page.locator('[data-route="'+route+'"]')).to_have_attribute('aria-pressed','true')
            expect(page.locator('.subprocess-node')).to_have_count(51)
            if route=='1':
                expect(page.locator('.stage-node[data-stage="09"]')).to_have_class(re.compile('dimmed'))
                assert page.locator('.subprocess-node.dimmed[data-process-stage="09"]').count()>0
                assert page.locator('.graph-edge.dimmed').count()>0
                snap(page,'whole-process-software');check_fit(page)
        page.locator('[data-graph-action="collapse-all"]').click()
        page.locator('[data-journey-lens="lifecycle"]').click()
        page.go_back();expect(page.locator('[data-journey-lens="whole"]')).to_have_attribute('aria-pressed','true')
        page.go_forward();expect(page.locator('[data-journey-lens="lifecycle"]')).to_have_attribute('aria-pressed','true')
        legacy=context.new_page();legacy.on('pageerror',lambda error:report['errors'].append(str(error)))
        legacy.goto((ROOT/'index.html').as_uri()+'#process')
        expect(legacy.locator('[data-journey-lens="whole"]')).to_have_attribute('aria-pressed','true')
        expect(legacy.locator('[data-graph-action="expand-all"]')).to_be_visible();legacy.close()
        passed('Whole process lives in Journey with shared route filters, all graph controls, history and legacy links')

        nav(page,'branches')
        expect(page.locator('.route-stage-key')).to_have_count(12)
        expect(page.locator('.route-step .route-stage-ref')).to_have_count(24)
        partner=page.locator('.route-step').filter(has=page.get_by_text('Partner agreement',exact=True))
        expect(partner.locator('.route-stage-ref')).to_contain_text('07')
        expect(partner.locator('.route-stage-ref')).to_contain_text('Proposal & contract')
        partner.hover()
        expect(page.locator('.route-stage-key[data-trace-stage="07"]')).to_have_class(re.compile('is-related'))
        assert page.locator('.route-step.is-related').count()==4
        expect(page.locator('#routeTraceHint')).to_contain_text('07 · Proposal & Contracting')
        snap(page,'business-paths-linked');check_fit(page)
        assert page.evaluate('''() => [...document.querySelectorAll('.route-step')].every(e=>{const r=e.closest('.route-row').getBoundingClientRect(),b=e.getBoundingClientRect();return b.top>=r.top&&b.bottom<=r.bottom})'''),'A route card exceeds its row.'
        partner.click();expect(page.locator('#drawerTitle')).to_have_text(initial['stages'][6]['title'])
        page.locator('[data-action="close-drawer"]').click()
        page.mouse.move(2,2)
        page.locator('.route-stage-key[data-trace-stage="06"]').focus()
        expect(page.locator('#routeTraceHint')).to_contain_text('Assessment & Solution Design')
        assert page.locator('.route-step.is-related').count()==6
        page.locator('.route-stage-key[data-trace-stage="06"]').click()
        page.locator('[data-route="1"]').focus();page.mouse.move(2,2)
        expect(page.locator('.route-stage-key[data-trace-stage="06"]')).to_have_attribute('aria-pressed','true')
        assert page.locator('.route-step.is-related').count()==6
        page.locator('.route-stage-key[data-trace-stage="06"]').click()
        page.locator('[data-route="all"]').focus();page.mouse.move(2,2)
        expect(page.locator('.business-paths-panel')).not_to_have_class(re.compile('is-tracing'))
        page.set_viewport_size({'width':1366,'height':768});check_fit(page);snap(page,'business-paths-laptop')
        page.set_viewport_size({'width':1440,'height':900});nav(page,'overview')
        passed('Business milestones expose canonical stage names and numbers, with linked hover, keyboard and persistent traces')

        page.locator('.stage-node[data-stage="07"]').click()
        expect(page.locator('#detailDialog')).to_be_visible()
        expect(page.locator('#detailDialog .open-question')).to_have_count(len(initial['stages'][6]['questions']))
        page.locator('.drawer-tabs [data-detail-tab="edit"]').click()
        page.locator('#stageForm [name="title"]').fill('Pinned transactional edit')
        page.locator('#detailDialog [data-details-mode="pinned"]').click()
        expect(page.locator('#detailDialog')).not_to_be_visible()
        expect(page.locator('#pinnedInspector')).to_be_visible()
        expect(page.locator('#pinnedInspector #stageForm [name="title"]')).to_have_value('Pinned transactional edit')
        assert page.locator('#stageForm').count()==1
        nav(page,'process');page.locator('[data-expand-stage="01"]').click()
        expect(page.locator('#pinnedInspector #stageForm [name="title"]')).to_have_value('Pinned transactional edit')
        nav(page,'overview')
        snap(page,'pinned-edit');check_fit(page)
        page.locator('#pinnedInspector [data-details-mode="popup"]').click()
        expect(page.locator('#detailDialog #stageForm [name="title"]')).to_have_value('Pinned transactional edit')
        assert page.locator('#stageForm').count()==1
        page.locator('[form="stageForm"]').click()
        expect(page.locator('#drawerTitle')).to_have_text('Pinned transactional edit')
        page.locator('[data-action="close-drawer"]').click()
        assert export(page)['stages'][6]['title']=='Pinned transactional edit'
        passed('Popup-to-pin-to-popup keeps unsaved form values and saves exactly once')

        page.locator('.stage-node[data-stage="05"]').click();page.locator('#detailDialog [data-details-mode="pinned"]').click()
        expect(page.locator('#pinnedInspector #drawerTitle')).to_have_text(initial['stages'][4]['title'])
        page.locator('.stage-node[data-stage="11"]').click()
        expect(page.locator('#pinnedInspector #drawerTitle')).to_have_text(initial['stages'][10]['title'])
        page.locator('.drawer-tabs [data-detail-tab="steps"]').click()
        expect(page.locator('.subprocess-card')).to_have_count(len(initial['stages'][10]['steps']))
        page.locator('[data-substep-select="1"]').click()
        expect(page.locator('.selected-subprocess h3')).to_have_text(initial['stages'][10]['steps'][1]['title'])
        page.locator('[data-subprocess-view="list"]').click()
        expect(page.locator('.substep')).to_have_count(len(initial['stages'][10]['steps']))
        page.locator('[data-subprocess-view="flow"]').click()
        page.locator('.selected-subprocess [data-edit-step="1"]').click()
        page.locator('#stepForm [name="title"]').fill('Unsaved subprocess pin check')
        page.locator('#pinnedInspector [data-details-mode="popup"]').click()
        expect(page.locator('#stepForm [name="title"]')).to_have_value('Unsaved subprocess pin check')
        page.locator('#detailDialog [data-details-mode="pinned"]').click()
        expect(page.locator('#stepForm [name="title"]')).to_have_value('Unsaved subprocess pin check')
        page.locator('[data-action="cancel-step"]').click()
        snap(page,'pinned-subprocess-flow')
        expect(page.locator('.conditional-subprocess')).to_contain_text('Manage warranty / RMA')
        page.locator('.conditional-subprocess [data-substep-select="2"]').click()
        page.locator('.selected-subprocess [data-edit-step="2"]').click()
        page.locator('#stepForm [name="title"]').fill('Handle service claim')
        page.locator('[form="stepForm"]').click()
        expect(page.locator('.conditional-subprocess')).to_contain_text('Handle service claim')
        page.locator('[data-action="close-drawer"]').click()
        passed('Pinned detail follows selection; subprocess Flow and List show the same records')

        # Return to popup before checking branch and whole-map interactions.
        page.locator('[data-details-mode="popup"]').click()
        page.locator('[data-action="close-drawer"]').click()
        page.locator('.stage-node[data-stage="05"]').click();page.locator('.drawer-tabs [data-detail-tab="steps"]').click()
        expect(page.locator('.choice-flow .subprocess-card')).to_have_count(4)
        expect(page.locator('.choice-root')).to_have_text('Choose one or more business paths')
        snap(page,'route-choice-subprocesses')
        page.locator('[data-action="close-drawer"]').click()
        passed('Route choices are forks; warranty/RMA is conditional even after renaming its step')
        page.locator('[data-journey-lens="branches"]').first.click()
        expect(page.locator('.branch-path')).to_have_count(0)
        expect(page.locator('.stage-node')).to_have_count(12)
        expect(page.locator('.exception-context')).to_have_attribute('data-exception-context','05')
        expect(page.locator('.exception-empty')).to_be_visible()
        page.locator('.all-exceptions summary').click()
        page.locator('.all-exceptions [data-stage="07"]').first.click()
        expect(page.locator('.exception-item')).to_have_count(3)
        expect(page.locator('.exception-context')).to_contain_text('Advance payment not received')
        expect(page.locator('.stage-node.selected')).to_have_attribute('data-stage','07')
        page.locator('.all-exceptions summary').click()
        page.locator('.all-exceptions [data-stage="10"]').first.click()
        expect(page.locator('.exception-item')).to_contain_text('Proposed path')
        snap(page,'branches-rework');check_fit(page)
        page.locator('#pinnedInspector [data-details-mode="popup"]').click()
        page.locator('[data-action="close-drawer"]').click()
        passed('Contextual exception proposals stay beside the lifecycle with one synchronized stage selection')

        nav(page,'process')
        expect(page.locator('.expand-stage')).to_have_count(12)
        page.locator('[data-graph-action="expand-all"]').click()
        count=sum(len(stage['steps']) for stage in initial['stages'])
        expect(page.locator('.subprocess-node')).to_have_count(count)
        expect(page.locator('.exception-node')).to_have_count(14)
        assert page.locator('.graph-edge.conditional').count()>0
        snap(page,'whole-process-expanded');check_fit(page)
        page.locator('#showExceptions').uncheck();expect(page.locator('.exception-node')).to_have_count(0)
        # A longer edited subprocess sequence must not overlap the next stage row.
        long_model=export(page)
        while len(long_model['stages'][0]['steps'])<10:
            long_model['stages'][0]['steps'].append({'title':'Additional test step','owner':'Test owner','detail':'Synthetic layout fixture'})
        with page.expect_event('dialog'):
            page.locator('#importFile').set_input_files({'name':'long-model.json','mimeType':'application/json','buffer':json.dumps(long_model).encode()})
        expect(page.locator('#toast')).to_contain_text('Blueprint imported')
        page.locator('[data-graph-action="expand-all"]').click()
        assert page.evaluate('''() => {const a=graphLayout.nodes.filter(n=>['01','02','03'].includes(n.stage)),b=graphLayout.nodes.filter(n=>['04','05','06'].includes(n.stage));return Math.max(...a.map(n=>n.y+n.h))<Math.min(...b.map(n=>n.y));}''')
        # Restore the original reviewed stage data after this synthetic boundary case.
        with page.expect_event('dialog'):
            page.locator('#importFile').set_input_files({'name':'restore.json','mimeType':'application/json','buffer':json.dumps(initial).encode()})
        expect(page.locator('#toast')).to_contain_text('Blueprint imported')
        page.locator('[data-graph-action="collapse-all"]').click();expect(page.locator('.subprocess-node')).to_have_count(0)
        page.locator('[data-expand-stage="07"]').click()
        expect(page.locator('.subprocess-node')).to_have_count(len(initial['stages'][6]['steps']))
        page.locator('[data-graph-action="actual-size"]').click()
        # Fit shows global structure; direct click is targeted to a visible first-stage child.
        page.locator('[data-graph-action="collapse-all"]').click();page.locator('[data-expand-stage="01"]').click()
        page.locator('#zoomFit').click()
        page.locator('[data-graph-step="0"][data-process-stage="01"]').click()
        expect(page.locator('#detailDialog')).to_be_visible()
        expect(page.locator('.selected-subprocess h3')).to_have_text(initial['stages'][0]['steps'][0]['title'])
        page.locator('[data-action="close-drawer"]').click()
        passed('Whole-process explorer expands actual subprocesses, toggles exception edges and drills down')

        nav(page,'roles')
        expect(page.locator('.named-stage')).to_have_count(12)
        expect(page.locator('.named-stage strong')).to_contain_text(['First contact','Qualification','NDA & checks','Technical intro','Route choice','Assessment & design','Proposal & contract','Procurement & build','Logistics','Deploy & accept','Support','Renew or exit'])
        page.locator('[data-role="customer"][data-role-stage="01"]').click()
        expect(page.locator('#contributionDialog')).to_be_visible();expect(page.locator('#detailDialog')).not_to_be_visible()
        expect(page.locator('#contributionDialog')).to_contain_text('Intro & business need')
        page.locator('#contributionForm [name="notes"]').fill('Uncommitted note')
        page.locator('#contributionForm [data-contribution-close]').click()
        assert 'roleContributions' not in export(page)['stages'][0]
        page.locator('[data-role="customer"][data-role-stage="04"]').click()
        expect(page.locator('#contributionDialog')).to_contain_text('No activity is mapped')
        snap(page,'participation-note-editor')
        page.locator('#contributionForm [name="activity"]').fill('Workshop-added customer clarification')
        page.locator('#contributionForm [name="notes"]').fill('<b>Plain text note</b>')
        page.locator('#contributionForm [name="reviewState"]').select_option('needs_review')
        page.locator('#contributionForm button[type="submit"]').click()
        expect(page.locator('[data-role="customer"][data-role-stage="04"] .note-mark')).to_be_visible()
        data=export(page);note=data['stages'][3]['roleContributions']['customer']
        assert note=={'activity':'Workshop-added customer clarification','notes':'<b>Plain text note</b>','reviewState':'needs_review'}
        page.locator('[data-role-lens="review"]').click();snap(page,'people-note-review')
        page.reload();nav(page,'roles');page.locator('[data-role="customer"][data-role-stage="04"]').click()
        expect(page.locator('#contributionForm [name="notes"]')).to_have_value('<b>Plain text note</b>')
        page.locator('#contributionForm [data-contribution-close]').click()
        page.locator('.named-stage[data-stage="03"]').click();expect(page.locator('#detailDialog')).to_be_visible()
        page.locator('[data-action="close-drawer"]').click()
        passed('Named stage headers, task-specific cells, empty-cell notes, cancel, source colors and persisted annotations')

        # Roundtrip the new extension and reject malformed annotations before replacing data.
        with page.expect_event('dialog'):
            page.locator('#importFile').set_input_files({'name':'notes.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
        expect(page.locator('#toast')).to_contain_text('Blueprint imported')
        assert export(page)['stages']==data['stages']
        bad=json.loads(json.dumps(data));bad['stages'][3]['roleContributions']['customer']['notes']=42
        page.locator('#importFile').set_input_files({'name':'bad.json','mimeType':'application/json','buffer':json.dumps(bad).encode()})
        expect(page.locator('#toast')).to_contain_text('Import failed')
        assert export(page)['stages']==data['stages']
        passed('Actor-note JSON roundtrip and validation preserve existing stage/custom-field data')

        nav(page,'money');expect(page.locator('.flow-detail')).to_have_count(3)
        assert all(page.locator('.flow-detail').nth(i).is_visible() for i in range(3))
        for mode in ['hardware','consulting','software']:
            page.locator(f'[data-contract="{mode}"]').click()
            alternatives=['referral','reseller','joint'] if mode=='software' else [None]
            for alternative in alternatives:
                if alternative:page.locator(f'[data-software="{alternative}"]').click()
                expect(page.locator('.flow-symbol')).to_have_count(0)
                expect(page.locator('.flow-title').first).to_have_text('EU customer')
                assert page.locator('.flow-title').first.evaluate('(e)=>getComputedStyle(e).color')!=page.locator('.flow-subject').first.evaluate('(e)=>getComputedStyle(e).color')
                check_fit(page)
        snap(page,'contract-heading-hierarchy')
        nav(page,'logistics');expect(page.locator('.flow-detail')).to_have_count(4)
        assert all(page.locator('.flow-detail').nth(i).is_visible() for i in range(4))
        for mode in ['staging','direct','returns']:
            page.locator(f'[data-shipping="{mode}"]').click();expect(page.locator('.flow-symbol')).to_have_count(0);check_fit(page)
        snap(page,'delivery-heading-hierarchy')
        classic=context.new_page();classic.on('pageerror',lambda error:report['errors'].append(str(error)))
        classic.goto((ROOT/'classic.html').as_uri())
        expect(classic.frame_locator('iframe').locator('.map-node')).to_have_count(12)
        expect(classic.locator('a[href="index.html"]')).to_be_visible()
        passed('Commercial/delivery subtexts restored; Classic and current version are both usable')
        # Fit the other graph/branch/pin states at laptop size as well.
        page.set_viewport_size({'width':1366,'height':768});nav(page,'overview')
        page.locator('[data-journey-lens="lifecycle"]').click();page.locator('[data-details-mode="pinned"]').click();check_fit(page);snap(page,'pinned-laptop-1366')
        page.locator('[data-action="close-drawer"]').click();page.set_viewport_size({'width':390,'height':844});nav(page,'overview');check_fit_x=page.evaluate('document.documentElement.scrollWidth-innerWidth');assert check_fit_x<=2
        snap(page,'mobile-workflow')
        touch=browser.new_context(viewport={'width':390,'height':844},has_touch=True)
        mobile=touch.new_page();mobile.on('pageerror',lambda error:report['errors'].append(str(error)))
        mobile.goto((ROOT/'index.html').as_uri()+'#branches')
        mobile.locator('[data-trace-stage="07"]').tap()
        expect(mobile.locator('[data-trace-stage="07"]')).to_have_attribute('aria-pressed','true')
        assert mobile.locator('.route-step.is-related').count()==4
        assert mobile.evaluate('document.documentElement.scrollWidth-innerWidth')<=2
        snap(mobile,'mobile-business-relations');touch.close()
        assert not report['errors'],report['errors']
        passed('Pinned laptop and mobile layouts; no JavaScript page errors across all new interactions')
        context.close();browser.close()
except Exception:
    import traceback
    report['errors'].append(traceback.format_exc());print(report['errors'][-1],flush=True)
finally:
    report['result']='PASS' if not report['errors'] else 'FAIL'
    (OUT/'feedback-results.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
sys.exit(0 if not report['errors'] else 1)
