import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | sidepanel', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(hbs`<Sidepanel />`);

    assert.dom('h2.year-title').includesText('2026-2027');
  });

  test('it renders training days', async function (assert) {
    await render(hbs`<Sidepanel />`);

    const headings = document.querySelectorAll('h2');
    const texts = Array.from(headings).map((h) => h.textContent.trim());

    assert.ok(texts.some((t) => t.includes('Mardi')));
    assert.ok(texts.some((t) => t.includes('Jeudi')));
    assert.ok(texts.some((t) => t.includes('Dimanche')));
  });

  test('it renders contact section', async function (assert) {
    await render(hbs`<Sidepanel />`);

    const headings = document.querySelectorAll('h2');
    const texts = Array.from(headings).map((h) => h.textContent.trim());

    assert.ok(texts.some((t) => t.includes('Contact')));
    assert.dom('a[href^="mailto:"]').exists();
  });
});
