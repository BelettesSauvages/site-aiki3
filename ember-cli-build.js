/* eslint-disable n/no-unpublished-require */
'use strict';

const EmberApp = require('ember-cli/lib/broccoli/ember-app');

module.exports = function (defaults) {
  const app = new EmberApp(defaults);

  app.import('node_modules/photoswipe/dist/photoswipe.css');
  app.import('node_modules/photoswipe/dist/umd/photoswipe.umd.min.js', {
    type: 'vendor',
  });

  return app.toTree();
};
