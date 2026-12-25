import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Controller | club', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    let controller = this.owner.lookup('controller:club');
    assert.ok(controller);
  });

  test('gallery is loaded', function (assert) {
    let controller = this.owner.lookup('controller:club');

    assert.ok(controller.gallery.length > 0, 'has gallery items');

    controller.gallery.forEach((item) => {
      assert.ok(item.title, 'gallery item has title');
      assert.ok(item.src, 'gallery item has src');
      assert.ok(item.w, 'gallery item has width');
      assert.ok(item.h, 'gallery item has height');
    });
  });
});
