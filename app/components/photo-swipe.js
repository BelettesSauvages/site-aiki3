/* global PhotoSwipe */

import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { guidFor } from '@ember/object/internals';

export default class PhotoSwipeComponent extends Component {
  @tracked pswp;
  pswpId = guidFor(this);
  actions = {
    open: this.open.bind(this),
  };

  open(actionOptions = {}) {
    const items = this.args.items.map((item) => ({
      src: item.src,
      width: item.w,
      height: item.h,
      title: item.title,
    }));

    const options = {
      dataSource: items,
      index: actionOptions.index || 0,
      history: this.args.history !== false,
      ...actionOptions,
    };

    // Clean up previous instance
    if (this.pswp) {
      this.pswp.destroy();
    }

    this.pswp = new PhotoSwipe(options);
    this.pswp.init();
  }

  willDestroy() {
    super.willDestroy(...arguments);
    if (this.pswp) {
      this.pswp.destroy();
      this.pswp = null;
    }
  }
}
