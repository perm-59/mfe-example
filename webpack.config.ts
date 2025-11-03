const {
  shareAll,
  withModuleFederationPlugin,
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'todo',
  filename: 'remoteEntry.js',
  exposes: {
    './Component': './src/app/test.component.ts', // обязательно для loadComponent
  },
  shared: {
    
  },
});
