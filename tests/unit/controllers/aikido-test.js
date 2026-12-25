import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Controller | aikido', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    let controller = this.owner.lookup('controller:aikido');
    assert.ok(controller);
  });

  test('definitions are loaded', function (assert) {
    let controller = this.owner.lookup('controller:aikido');
    assert.ok(controller.definitions.length > 0, 'has definitions');
  });

  test('tabs are computed correctly', function (assert) {
    let controller = this.owner.lookup('controller:aikido');
    let tabs = controller.tabs;

    // Calculate expected assertion count:
    // 1 for tabs.length check
    // 2 per tab (title + definitions.length)
    // 1 per definition (charAt check)
    let totalDefinitions = tabs.reduce(
      (sum, tab) => sum + tab.definitions.length,
      0
    );
    assert.expect(1 + tabs.length * 2 + totalDefinitions);

    assert.ok(tabs.length > 0, 'has tabs');

    // Each tab should have a title and definitions
    tabs.forEach((tab) => {
      assert.ok(tab.title, 'tab has title');
      assert.ok(tab.definitions.length > 0, 'tab has definitions');

      // All definitions in a tab should start with the same letter
      tab.definitions.forEach((def) => {
        assert.strictEqual(
          def.title.charAt(0),
          tab.title,
          `definition "${def.title}" starts with "${tab.title}"`
        );
      });
    });
  });

  test('tabs are sorted alphabetically', function (assert) {
    let controller = this.owner.lookup('controller:aikido');
    let tabs = controller.tabs;
    let titles = tabs.map((t) => t.title);
    let sorted = [...titles].sort();

    assert.deepEqual(titles, sorted, 'tabs are sorted');
  });

  test('currentTab defaults to A', function (assert) {
    let controller = this.owner.lookup('controller:aikido');
    assert.strictEqual(controller.currentTab, 'A', 'default tab is A');
  });
});
