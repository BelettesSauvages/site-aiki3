import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | photo-swipe', function (hooks) {
  setupRenderingTest(hooks);

  const mockItems = [
    { src: '/assets/test1.jpg', w: 400, h: 300, title: 'Test 1' },
    { src: '/assets/test2.jpg', w: 400, h: 300, title: 'Test 2' },
  ];

  test('it renders', async function (assert) {
    this.items = mockItems;

    await render(hbs`<PhotoSwipe @items={{this.items}} />`);

    assert.dom().exists();
  });
});
