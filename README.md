# demo-react-native-train

React Native 学习用 **monorepo**(pnpm workspaces)。每个实战练习一个独立 Expo app,共享 `packages/ui`。配套中文学习资料见 [`docs/`](./docs/README.md)。

> 技术栈:Expo SDK 56 · React Native 0.85.3 · React 19 · TypeScript。
> (`docs/` 文档以 RN 0.86 行文,与 0.85.3 概念完全一致,API 无差异。)

## 目录结构

```
.
├── apps/
│   ├── 00-demo/             范例 app(可运行参照,把 RN 地基组件全用一遍;先抄通再做练习)
│   ├── 01-business-card/    练习1 个人名片页
│   ├── 02-product-cards/    练习2 商品卡片列表
│   ├── 03-github-search/    练习3 GitHub 用户搜索(fetch + FlatList)
│   ├── 04-movie-app/        练习4 电影浏览(React Navigation 多页面)
│   ├── 05-todo-expense/     练习5 Todo/记账(存储+动画+测试 综合)
│   ├── 06-device-lab/       练习6 设备能力(相机/定位/传感器/通知)  ← 深度
│   ├── 07-gesture-motion/   练习7 手势与动画(Reanimated + Gesture)  ← 深度
│   ├── 08-data-layer/       练习8 数据层与存储(TanStack Query + SQLite)  ← 深度
│   └── 09-rich-ui/          练习9 富 UI(SVG / FlashList / WebView)  ← 深度
├── packages/
│   └── ui/                  共享组件库 @rn-train/ui(Card / AppButton)
├── docs/                    中文学习资料(11 章 + 学习计划 + 实战练习)
├── pnpm-workspace.yaml
├── .npmrc                   node-linker=hoisted(RN/Metro 最稳妥)
└── package.json            根:提供 00~09 启动快捷脚本
```

> **深度能力轨道(06~09)**:在「能独立做中小型 app」之后,这四个练习专门扩展「你能做什么」——调用设备能力、写跟手的手势动画、搭现代数据层、用富 UI 组件。对应文档 [docs 12~15 章](./docs/README.md#深度能力进阶1215)。这些 app 用到 `expo-camera`/`reanimated`/`expo-sqlite`/`react-native-svg` 等原生库,均兼容 Expo Go。

> **学习路径**:每个练习的 `App.tsx` 已改成「填空式脚手架」——数据、类型、文件结构和分步 `// TODO` 都给好了,你只需填核心逻辑,不会再面对一片空白。卡住时先看 `apps/00-demo`(从零讲透的可运行范例),再回看对应章节。脚手架**刻意不给完整答案**,自己写一遍才学得会。

## 运行

需先全局安装一次 Expo Go(本机 iOS 模拟器已预装)。在仓库根目录:

```bash
pnpm 00          # 启动范例 app(建议先跑这个,把交互点一遍再读它的源码)
pnpm 01          # 启动练习1(等价 pnpm --filter 01-business-card start)
pnpm 02 / 03 / 04 / 05         # 基础练习
pnpm 06 / 07 / 08 / 09         # 深度能力练习
```

或进入某个 app 目录:

```bash
cd apps/04-movie-app
pnpm start       # 启动 Metro,按 i 开 iOS 模拟器 / 扫码用真机 Expo Go
pnpm ios         # 直接启动并打开 iOS 模拟器
```

测试(练习5):

```bash
pnpm --filter 05-todo-expense test
```

类型检查 / 体检:

```bash
pnpm typecheck   # 所有包 tsc --noEmit
pnpm doctor      # 所有 app expo-doctor
```

## 离线说明

所有 npm 依赖已装入本机 pnpm 全局 store(`~/Library/pnpm/store/v10`),iOS 版 Expo Go 已缓存到 `~/.expo/ios-simulator-app-cache/` 并装入 iPhone 17 Pro 模拟器。因此**离线环境下可直接开发与 iOS 模拟器预览**:

- 装依赖:`pnpm install --offline`
- 跑应用:`pnpm 01` → 按 `i` 开 iOS 模拟器(从缓存装 Expo Go,无需联网)
- Metro 打包、热重载全程本地,无需网络

⚠️ 离线限制:

- **Android** 暂不可用(本机无 JDK/Android Studio,且离线无法装 Android 版 Expo Go)。需要时联网安装 JDK + Android Studio。
- 练习3 GitHub 搜索、练习4 拉取电影数据等**需要网络的功能**,离线时自然无法请求真实接口(可改用本地 mock 数据练习)。
- 真机预览需手机已装 Expo Go 且与电脑同一局域网。

## 代码规范(ESLint + Prettier)

根目录统一配置,覆盖所有 app 与 packages:

- **ESLint**(`eslint.config.js`,flat config):基于 Expo 官方规则集 `eslint-config-expo`,查漏 RN 常见错误(漏 key、未用变量、hooks 依赖等)。注意 Expo SDK 56 对应 **ESLint 9**(不可升级到 10,插件尚不兼容)。
- **Prettier**(`.prettierrc`):单引号、加分号、`trailingComma: all`、行宽 80;格式与 lint 分离,`eslint-config-prettier` 已关闭冲突规则。`docs/` 为手写中文,已在 `.prettierignore` 中排除。

```bash
pnpm lint            # 检查
pnpm lint:fix        # 自动修可修的
pnpm format          # 用 Prettier 格式化
pnpm format:check    # 只检查格式不改文件
```

> 提示:可在编辑器装 ESLint / Prettier 插件,开启「保存时格式化」,获得即时反馈。

## 包管理约定

本仓库用 **pnpm**(workspaces)。请勿混用 npm/yarn。新增依赖优先用 `npx expo install <pkg>`(自动选 SDK 兼容版本)。
