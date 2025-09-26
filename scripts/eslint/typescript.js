module.exports = {
  extends: ['./index.js', './rules/typescript.js', 'eslint-config-prettier/@typescript-eslint'].map(require.resolve),
  rules: {
    'explicit-module-boundary-types': 'off'
  }
};
