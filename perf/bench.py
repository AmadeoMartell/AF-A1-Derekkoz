import json
import statistics
import sys
from playwright.sync_api import sync_playwright

URL, OUT, RUNS = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 5
ROWS = '.corpus-table tbody tr, .corpus-list .corpus-row'

OBSERVE = '''
window.__ev = [];
new PerformanceObserver((l) => l.getEntries().forEach((e) => e.interactionId && window.__ev.push([e.interactionId, e.name, e.duration])))
  .observe({ type: 'event', durationThreshold: 16, buffered: false });
window.__lt = [];
new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lt.push(e.duration))).observe({ type: 'longtask' });
'''
FRAME = 'new Promise((r) => requestAnimationFrame(() => setTimeout(r)))'


def interactions(page):
    ev = page.evaluate('window.__ev.splice(0)')
    page.evaluate('window.__lt.splice(0)')
    by = {}
    for iid, _, d in ev:
        by[iid] = max(by.get(iid, 0), d)
    return list(by.values()) or [0]


def run(p):
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1440, 'height': 1000})
    ctx.add_init_script("localStorage.setItem('derekkoz.settings', JSON.stringify({theme:'light',latency:0,simulateErrors:false}))")
    page = ctx.new_page()
    cdp = ctx.new_cdp_session(page)
    page.goto(URL + '/login')
    page.click('button:has-text("Sign in")')
    page.wait_for_selector('.stat')
    cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4})
    page.evaluate(OBSERVE)
    r = {}
    page.evaluate("window.__t0 = performance.now(); document.querySelector('a[href=\"/corpus\"]').click()")
    page.wait_for_selector(ROWS, timeout=60000)
    r['open_ms'] = page.evaluate(f'{FRAME}.then(() => performance.now() - window.__t0)')
    r['dom_nodes'] = page.evaluate("document.getElementsByTagName('*').length")
    r['rows_in_dom'] = page.locator(ROWS).count()
    cdp.send('HeapProfiler.collectGarbage')
    r['heap_mb'] = cdp.send('Runtime.getHeapUsage')['usedSize'] / 2**20
    interactions(page)

    page.click('input[type=search]')
    page.wait_for_timeout(1000)
    interactions(page)
    for ch in 'жер':
        cdp.send('Input.dispatchKeyEvent', {'type': 'keyDown', 'text': ch, 'unmodifiedText': ch, 'key': ch})
        cdp.send('Input.dispatchKeyEvent', {'type': 'keyUp', 'key': ch})
        page.wait_for_timeout(3000)
    r['query'] = page.input_value('input[type=search]') == 'жер'
    keys = interactions(page)
    r['type_avg_ms'] = statistics.mean(keys)
    r['type_max_ms'] = max(keys)
    page.keyboard.press('Control+A')
    page.keyboard.press('Backspace')
    page.wait_for_timeout(4000)
    interactions(page)

    page.locator(ROWS).nth(4).click()
    page.wait_for_timeout(3000)
    r['select_ms'] = max(interactions(page))

    page.locator(ROWS).nth(2).locator('.star').click()
    page.wait_for_timeout(3000)
    r['bookmark_ms'] = max(interactions(page))

    page.click('button.link:has-text("Words")')
    page.wait_for_timeout(4000)
    r['sort_ms'] = max(interactions(page))

    page.focus('select[aria-label=Status]')
    page.keyboard.press('ArrowDown')
    page.wait_for_timeout(4000)
    r['filter_ms'] = max(interactions(page))
    b.close()
    return r


with sync_playwright() as p:
    runs = [run(p) for _ in range(RUNS)]
for r in runs:
    print({k: round(v, 1) for k, v in r.items()})
med = {k: statistics.median(r[k] for r in runs) for k in runs[0]}
print('MEDIAN', {k: round(v, 1) for k, v in med.items()})
json.dump({'runs': runs, 'median': med}, open(OUT, 'w'), indent=1)
