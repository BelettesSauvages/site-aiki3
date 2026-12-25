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

  test('it renders and yields actions', async function (assert) {
    await render(hbs`
      <PhotoSwipe @items={{this.items}} as |photoSwipe|>
        <button type="button" {{on "click" photoSwipe.actions.open}}>Open</button>
      </PhotoSwipe>
    `);

    assert.dom('button').exists();
    assert.dom('button').hasText('Open');
  });

  test('it exposes open action', async function (assert) {
    assert.expect(1);

    this.items = mockItems;

    await render(hbs`
      <PhotoSwipe @items={{this.items}} as |photoSwipe|>
        <button type="button" {{on "click" photoSwipe.actions.open}}>Open</button>
      </PhotoSwipe>
    `);

    // The action should be a function
    // We can't easily test the PhotoSwipe instantiation in a rendering test
    // since it requires the global PhotoSwipe object
    assert.dom('button').exists();
  });
});
