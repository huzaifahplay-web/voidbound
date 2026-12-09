"""Optional Chromium integration test. Serve parent of the project at port 8080."""
import os
from playwright.sync_api import sync_playwright, expect

base = os.environ.get('GAME_URL', 'http://localhost:8080/VOIDBOUND/')
def btn(page, name):
    return page.get_by_role('button', name=name, exact=True)
def next_to(page, target):
    for _ in range(40):
        if page.locator(target).first.is_visible():
            return
        btn(page, 'Next ▶').click(timeout=3000)
    raise AssertionError(target)
def fast_text(page):
    btn(page, 'Settings').click()
    page.get_by_label('Slower text').fill('0')
    btn(page, 'Close').click()
def enter_battle(page, route, training):
    btn(page, 'New Game').click()
    if btn(page, 'Start new game').is_visible():
        btn(page, 'Start new game').click()
    next_to(page, '#choices button')
    btn(page, route).click()
    next_to(page, '#choices button')
    btn(page, training).click()
    next_to(page, '#next:text-is("Face the Warden ▶")')
    btn(page, 'Face the Warden ▶').click()
def fit(page):
    assert page.evaluate('document.documentElement.scrollWidth === window.innerWidth')
def no_errors(page):
    errors=[]
    page.on('pageerror', lambda error: errors.append(str(error)))
    return errors
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    desktop=browser.new_page(viewport={'width':1280,'height':800},reduced_motion='reduce')
    errors=no_errors(desktop)
    desktop.goto(base);fast_text(desktop);fit(desktop)
    enter_battle(desktop,'Count the delay in the reflection.','Listen for the repeating tone. Train Intelligence.')
    expect(desktop.locator('#enemyHP')).to_contain_text('87 / 96')
    btn(desktop,'Menu').click();btn(desktop,'Save game').click();btn(desktop,'Slot 1 · Empty').click()
    btn(desktop,'Echo Lance · 7 SP').click()
    expect(desktop.locator('#turn')).to_contain_text('TURN 2')
    desktop.reload();btn(desktop,'Continue').click()
    desktop.get_by_role('button',name='Autosave',exact=False).click()
    expect(desktop.locator('#turn')).to_contain_text('TURN 2')
    btn(desktop,'Echo Lance · 7 SP').click()
    btn(desktop,'Guard · +3 SP').click()
    btn(desktop,'Strike').click()
    btn(desktop,'Strike').click()
    btn(desktop,'Strike').click()
    expect(desktop.get_by_role('heading',name='Victory / Level up')).to_be_visible()
    btn(desktop,'Close').click()
    next_to(desktop,'#next:text-is("End chapter ▶")')
    btn(desktop,'End chapter ▶').click()
    expect(desktop.get_by_role('heading',name='End of Phase 1')).to_be_visible()
    btn(desktop,'Title screen').click();btn(desktop,'Continue').click()
    desktop.get_by_role('button',name='Slot 1 · Lv.',exact=False).click()
    expect(desktop.locator('#turn')).to_contain_text('TURN 1')
    assert not errors,errors
    mobile=browser.new_page(viewport={'width':360,'height':780},device_scale_factor=2,is_mobile=True,has_touch=True,reduced_motion='reduce')
    errors=no_errors(mobile)
    mobile.goto(base);fast_text(mobile);fit(mobile)
    btn(mobile,'New Game').tap();btn(mobile,'Auto: Off').tap();expect(btn(mobile,'Auto: On')).to_be_visible()
    btn(mobile,'Skip: Off').tap()
    expect(btn(mobile,'Stand beside Mary. Tell her what you see.')).to_be_visible()
    btn(mobile,'Stand beside Mary. Tell her what you see.').tap()
    next_to(mobile,'#choices button')
    btn(mobile,'Ask Mary to tap the rhythm back. [Trust]').tap()
    next_to(mobile,'#next:text-is("Face the Warden ▶")')
    btn(mobile,'Face the Warden ▶').tap();fit(mobile)
    btn(mobile,'Menu').tap();btn(mobile,'Field journal').tap()
    expect(mobile.get_by_text('First Aid ×2 · Echo Ring equipped',exact=False)).to_be_visible()
    btn(mobile,'Close').tap()
    for _ in range(35):
        if btn(mobile,'Retry encounter').is_visible():break
        btn(mobile,'Guard · +3 SP').tap(timeout=2500)
        mobile.wait_for_function("!document.querySelector('#guard') || !document.querySelector('#guard').disabled")
    btn(mobile,'Retry encounter').tap()
    expect(mobile.locator('#playerHP')).to_contain_text('78 / 78')
    expect(mobile.locator('#turn')).to_contain_text('TURN 1')
    fit(mobile)
    for size in [{'width':320,'height':640},{'width':780,'height':360}]:
        mobile.set_viewport_size(size);fit(mobile)
    assert not errors,errors
    browser.close()
print('Chromium desktop and mobile-emulation integration passed.')
