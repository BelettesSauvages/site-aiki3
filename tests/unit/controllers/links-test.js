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

    // 1 for length check + 3 per item (title, url, image)
    assert.expect(1 + controller.linkItems.length * 3);

    assert.ok(controller.linkItems.length > 0, 'has link items');

    controller.linkItems.forEach((item) => {
      assert.ok(item.title, 'link item has title');
      assert.ok(item.url, 'link item has url');
      assert.ok(item.image, 'link item has image');
    });
  });

  test('docs are loaded', function (assert) {
    let controller = this.owner.lookup('controller:links');

    // 1 for length check + 2 per doc (title, url)
    assert.expect(1 + controller.docs.length * 2);

    assert.ok(controller.docs.length > 0, 'has docs');

    controller.docs.forEach((doc) => {
      assert.ok(doc.title, 'doc has title');
      assert.ok(doc.url, 'doc has url');
    });
  });
});
