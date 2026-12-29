import json
import re
import sys

from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173'
ROLES = {'Guest': None, 'Regular User': 'user', 'Manager': 'manager', 'Administrator': 'admin'}
URLS = ['/', '/corpus/1', '/corpus/1/questions', '/testset/2', '/ask', '/settings', '/experiments', '/admin/users', '/admin/users/3', '/admin/roles', '/no-such-page']

passed = failed = 0


def check(name, ok, detail=''):
    global passed, failed
    passed, failed = passed + bool(ok), failed + (not ok)
    print(f"  {'passed' if ok else 'FAILED'}  {name}{'  ' + str(detail) if detail != '' else ''}")


def sign_in(page, role, path='/login'):
    page.goto(BASE + path)
    page.get_by_role('button', name=role, exact=True).click()
    page.get_by_role('button', name='Sign in').click()
    page.wait_for_selector('.sidebar')


def settle(page):
    page.wait_for_function("!document.querySelector('.loading')")
    page.wait_for_timeout(150)


def result(page):
    if page.url.endswith('/login'):
        return 'login'
    text = page.inner_text('body')
    return '403' if '403. Access denied' in text else '404' if '404. Page not found' in text else 'open'


def roles_table(browser):
    print('\nWhat each role sees when the URL is opened directly')
    print(f"{'URL':22}" + ''.join(f'{r:16}' for r in ROLES))
    rows = {}
    for role, account in ROLES.items():
        context = browser.new_context()
        if account:
            sign_in(context.new_page(), role)
        tabs = {url: context.new_page() for url in URLS}
        for url, page in tabs.items():
            page.goto(BASE + url, wait_until='commit')
        for url, page in tabs.items():
            page.wait_for_selector('.sidebar, .login-page')
            settle(page)
            rows.setdefault(url, []).append(result(page))
        context.close()
    for url, cells in rows.items():
        print(f'{url:22}' + ''.join(f'{c:16}' for c in cells))
    limited = {'/experiments': ['login', '403', 'open', 'open'], '/no-such-page': ['login', '404', '404', '404']}
    for url, cells in rows.items():
        expected = ['login', '403', '403', 'open'] if url.startswith('/admin') else limited.get(url, ['login', 'open', 'open', 'open'])
        check(f'access to {url}', cells == expected)


def typing(browser, delay, text='жер учаскесі'):
    page = browser.new_context().new_page()
    sign_in(page, 'Regular User')
    page.get_by_role('link', name='Settings').click()
    page.get_by_label('Search delay (debounce)').select_option(str(delay))
    page.get_by_role('link', name='Corpus explorer').click()
    page.wait_for_selector('.corpus-row.corpus-head')
    settle(page)
    sent, cancelled = [], []
    page.on('request', lambda r: '/api/corpus?' in r.url and sent.append(r.url))
    page.on('requestfailed', lambda r: '/api/corpus?' in r.url and cancelled.append(r.url))
    page.get_by_placeholder('Search article title or text').press_sequentially(text, delay=120)
    page.wait_for_timeout(1200)
    settle(page)
    page.wait_for_timeout(1500)
    total = page.inner_text('.corpus-stats .stat b')
    page.context.close()
    return {'letters': len(text), 'sent': len(sent), 'cancelled': len(cancelled), 'found': total}


def flows(browser):
    print('\nNavigation and security')
    page = browser.new_context().new_page()
    page.goto(BASE + '/corpus/1?status=in_force&sort=words')
    page.wait_for_selector('.login-page')
    page.get_by_role('button', name='Regular User').click()
    page.get_by_role('button', name='Sign in').click()
    page.wait_for_selector('.tabs')
    check('sign in returns to the requested URL', page.url == BASE + '/corpus/1?status=in_force&sort=words', page.url)

    page.get_by_role('link', name='Dashboard').click()
    page.get_by_role('link', name='Corpus explorer').click()
    settle(page)
    check('sidebar link keeps the filters', page.url.endswith('/corpus?status=in_force&sort=words'), page.url)

    page.locator('.corpus-list .row-link').nth(2).click()
    page.wait_for_selector('.tabs')
    check('a row opens a nested route with the same filters', re.search(r'/corpus/\d+\?status=in_force&sort=words$', page.url), page.url)
    page.go_back()
    page.wait_for_selector('text=Select an article to see it.')
    check('browser Back closes the article', page.url.endswith('/corpus?status=in_force&sort=words'))

    search = page.get_by_placeholder('Search article title or text')
    search.press_sequentially('жер')
    page.get_by_role('button', name='Reset').click()
    page.wait_for_timeout(600)
    check('Reset cancels the text that was not sent yet', page.url.endswith('/corpus') and search.input_value() == '', page.url)

    page.goto(BASE + '/corpus/constructor')
    page.wait_for_selector('.alert')
    check('a strange article id shows an error', 'not found' in page.inner_text('.alert'))

    page.goto(BASE + '/corpus/999999')
    page.wait_for_selector('.alert')
    check('unknown article shows an error', 'not found' in page.inner_text('.alert'), page.inner_text('.alert span'))

    files = []
    page.on('request', lambda r: files.append(r.url))
    page.goto(BASE + '/admin/users')
    page.wait_for_selector('text=403. Access denied')
    check('403 page does not download the admin module', not any(re.search(r'(Admin|Users)Page', f) for f in files))
    check('403 page does not request the user list', not any('/api/users' in f for f in files))

    status = page.evaluate("""async () => {
      const { token } = JSON.parse(localStorage.getItem('derekkoz.a3.auth'))
      return (await fetch('/api/users', { headers: { Authorization: `Bearer ${token}` } })).status
    }""")
    check('direct request to the API without the permission', status == 403, status)

    page.evaluate("""() => localStorage.setItem('derekkoz.a3.auth', JSON.stringify({
      ...JSON.parse(localStorage.getItem('derekkoz.a3.auth')), user: { role: 'admin', permissions: ['users:manage'] } }))""")
    page.goto(BASE + '/admin/users')
    page.wait_for_selector('.sidebar')
    settle(page)
    check('role edited in localStorage is ignored', result(page) == '403')

    page.evaluate("localStorage.setItem('derekkoz.a3.auth', JSON.stringify({ token: 'forged' }))")
    page.goto(BASE + '/testset?status=draft')
    page.wait_for_selector('.login-page')
    check('forged token leads to the login page', page.url == BASE + '/login')

    page.get_by_role('button', name='Administrator').click()
    page.get_by_role('button', name='Sign in').click()
    page.wait_for_selector('.sidebar')
    page.get_by_role('link', name='Administration').click()
    page.wait_for_selector('.table')
    page.get_by_role('button', name='Sign out').click()
    page.wait_for_selector('.login-page')
    page.get_by_role('button', name='Regular User').click()
    page.get_by_role('button', name='Sign in').click()
    page.wait_for_selector('.sidebar')
    check('after sign out the next user starts from the dashboard', page.url == BASE + '/', page.url)
    page.context.close()


def typing_table(browser):
    print('\nTyping "жер учаскесі" in the corpus search')
    runs = {delay: typing(browser, delay) for delay in (0, 300)}
    for delay, run in runs.items():
        print(f'  debounce {delay} ms:', json.dumps(run))
    check('debounce sends fewer requests', runs[300]['sent'] < runs[0]['sent'])
    check('the result is the same', runs[300]['found'] == runs[0]['found'])


PARTS = {'roles': roles_table, 'typing': typing_table, 'flows': flows}

with sync_playwright() as p:
    browser = p.chromium.launch()
    for name in sys.argv[2:] or PARTS:
        PARTS[name](browser)
    browser.close()

print(f'\n{passed} passed, {failed} failed')
sys.exit(bool(failed))
