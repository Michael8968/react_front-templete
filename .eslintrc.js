const config = require('./scripts/eslint/typescript');

module.exports = {
  ...config,
  rules: {
    'no-use-before-define': 0,
  },
};
