import { module, test } from 'qunit';
import { setupApplicationTest } from 'ember-qunit';
import { click, visit } from '@ember/test-helpers';

module('Acceptance | aikido', function (hooks) {
  setupApplicationTest(hooks);

  test('clicking a letter selects the tab without scrolling', async function (assert) {
    await visit('/aikido');

    const lexique = document.getElementById('lexique');
    let scrollCalled = false;
    lexique.scrollIntoView = () => {
      scrollCalled = true;
    };

    assert.dom('.letters button').exists();
    assert.dom('.letters button.active').hasText('A', 'A is active by default');

    await click('.letters button:nth-child(2)');

    assert.strictEqual(
      this.owner.lookup('controller:aikido').currentTab,
      'B',
      'the selected tab changes',
    );
    assert
      .dom('.letters button.active')
      .hasText('B', 'B becomes the active letter');
    assert.false(scrollCalled, 'the lexicon does not scroll');
  });
});
