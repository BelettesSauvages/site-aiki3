import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Controller | links', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    let controller = this.owner.lookup('controller:links');
    assert.ok(controller);
  });

  test('linkItems are loaded', function (assert) {
    let controller = this.owner.lookup('controller:links');

    assert.ok(controller.linkItems.length > 0, 'has link items');

    controller.linkItems.forEach((item) => {
      assert.ok(item.title, 'link item has title');
      assert.ok(item.url, 'link item has url');
      assert.ok(item.image, 'link item has image');
    });
  });

  test('docs are loaded', function (assert) {
    let controller = this.owner.lookup('controller:links');

    assert.ok(controller.docs.length > 0, 'has docs');

    controller.docs.forEach((doc) => {
      assert.ok(doc.title, 'doc has title');
      assert.ok(doc.url, 'doc has url');
    });
  });
});
