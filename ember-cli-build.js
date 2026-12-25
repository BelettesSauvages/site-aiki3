'use strict';

const EmberApp = require('ember-cli/lib/broccoli/ember-app');

module.exports = function (defaults) {
  const app = new EmberApp(defaults, {
    fingerprint: {
      // ember-leaflet references these images by their plain names at runtime
      // (L.Icon.Default.imagePath and leaflet.css url()), so they must not be
      // fingerprinted or the URLs 404 in production builds.
      exclude: ['assets/images/**'],
    },
    emberData: {
      deprecations: {
        // New projects can safely leave this deprecation disabled.
        // If upgrading, to opt-into the deprecated behavior, set this to true and then follow:
        // https://deprecations.emberjs.com/id/ember-data-deprecate-store-extends-ember-object
        // before upgrading to Ember Data 6.0
        DEPRECATE_STORE_EXTENDS_EMBER_OBJECT: false,
      },
    },
    // Add options here
  });

  app.import('node_modules/leaflet/dist/leaflet.css');
  app.import('node_modules/photoswipe/dist/photoswipe.css');
  app.import('node_modules/photoswipe/dist/umd/photoswipe.umd.min.js', {
    type: 'vendor',
  });

  return app.toTree();
};
