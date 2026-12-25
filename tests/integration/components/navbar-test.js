import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | navbar', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(hbs`<Navbar />`);

    assert.dom('nav.navbar').exists();
    assert.dom('nav.navbar ul').exists();
  });

  test('it renders all navigation links', async function (assert) {
    await render(hbs`<Navbar />`);

    assert.dom('nav.navbar a').exists({ count: 6 });

    const links = document.querySelectorAll('nav.navbar a');
    const texts = Array.from(links).map((a) => a.textContent.trim());

    assert.ok(texts.some((t) => t.includes("L'aïkido")));
    assert.ok(texts.some((t) => t.includes('Le club')));
    assert.ok(texts.some((t) => t.includes('Venir Pratiquer')));
    assert.ok(texts.some((t) => t.includes('Liens')));
    assert.ok(texts.some((t) => t.includes('Stages')));
  });

  test('it renders the logo image', async function (assert) {
    await render(hbs`<Navbar />`);

    assert.dom('img[alt="Aiki3"]').exists();
  });
});
