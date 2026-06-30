// ESLint 扁平配置(ESLint 9+),覆盖整个 monorepo。
// 基于 Expo 官方规则集 eslint-config-expo,并用 eslint-config-prettier
// 关闭与 Prettier 冲突的格式类规则(格式交给 Prettier 独立处理)。
const expoConfig = require('eslint-config-expo/flat');
const eslintConfigPrettier = require('eslint-config-prettier');

module.exports = [
  ...expoConfig,
  eslintConfigPrettier,
  {
    ignores: [
      '**/node_modules/**',
      '**/.expo/**',
      '**/dist/**',
      '**/web-build/**',
      '**/android/**',
      '**/ios/**',
      '**/expo-env.d.ts',
    ],
  },
];
