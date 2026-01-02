// @ts-check
module.exports = {
  extends: ['@document-generator/eslint-config/eslint-next-app.cjs'],
  parserOptions: {
    tsconfigRootDir: __dirname,
  },
  ignorePatterns: ['next.config.js'],
};
