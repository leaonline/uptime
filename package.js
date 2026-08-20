Package.describe({
  name: 'leaonline:uptime',
  version: '1.0.0',
  // Brief, one-line summary of the package.
  summary: 'A simple uptime endpoint using WebApp',
  // URL to the Git repository containing the source code for this package.
  git: 'https://github.com/leaonline/uptime.git',
  // By default, Meteor will default to using README.md for documentation.
  // To avoid submitting documentation, set this field to null.
  documentation: 'README.md'
});

Package.onUse(function(api) {
  api.versionsFrom(['3.0']);
  api.use('ecmascript');
  api.mainModule('uptime.js', 'server');
});
