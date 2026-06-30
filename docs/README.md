# React Native 学习手册（中文）

> 面向**已有 React 经验**的开发者的 React Native 系统学习资料。内容基于官方文档 [reactnative.dev](https://reactnative.dev/docs/getting-started)（RN 0.86，默认新架构）整理，并附带分阶段实战练习。

## 这套资料是给谁的

你已经熟悉 React（组件、JSX、`useState`/`useEffect`、props/state、单向数据流）。所以这里**不会重复讲 React 基础**，而是聚焦于：

- React Native 与 Web React **到底有什么不同**；
- 移动端特有的组件、布局、交互、导航、原生能力；
- 哪些 Web 习惯在 RN 里会「踩坑」。

如果你想快速回顾 React 本身，看官方 [React Fundamentals](https://reactnative.dev/docs/intro-react) 即可，这里跳过。

## 目录

| # | 文档 | 内容 |
|---|------|------|
| 00 | [学习计划](./00-学习计划.md) | 分阶段路线图、时间安排、对 React 开发者的针对性建议 |
| 01 | [简介与工作原理](./01-简介与工作原理.md) | RN 是什么、如何把 JS 翻译成原生视图、核心组件 vs 原生组件 |
| 02 | [环境搭建](./02-环境搭建.md) | Expo vs CLI、跑起第一个 app、真机预览、热重载 |
| 03 | [核心组件](./03-核心组件.md) | View / Text / Image / TextInput / ScrollView 及其原生映射 |
| 04 | [样式与布局](./04-样式与布局.md) | StyleSheet、与 CSS 的区别、Flexbox（默认 column！） |
| 05 | [列表与滚动](./05-列表与滚动.md) | ScrollView vs FlatList vs SectionList、性能 |
| 06 | [用户交互](./06-用户交互.md) | TextInput 受控输入、Button、Pressable、Touchable |
| 07 | [网络请求](./07-网络请求.md) | fetch、async/await、结合 useEffect、WebSocket、平台限制 |
| 08 | [导航](./08-导航.md) | React Navigation、栈/标签/抽屉、跳转与传参 |
| 09 | [平台特定代码](./09-平台特定代码.md) | Platform.OS/select/Version、`.ios.js`/`.android.js` |
| 10 | [调试 · 测试 · 性能](./10-调试-测试-性能.md) | DevTools、Hermes、Jest/RNTL、60fps 与常见性能坑 |
| 11 | [进阶主题](./11-进阶主题.md) | 动画（Animated/Reanimated）、新架构、原生模块、生态库 |
| 🏗 | [实战练习](./实战练习.md) | 5 个由易到难的项目，配合各章节同步练手 |

## 怎么用这套资料

1. **先读 [学习计划](./00-学习计划.md)**，了解整体路线和你应该重点关注什么。
2. 按 01 → 11 顺序读章节。每章结尾有「小结」和官方延伸阅读。
3. **边读边练**：每完成一个阶段，就去 [实战练习](./实战练习.md) 做对应的项目。光看不练学不会移动端。
4. 用官方的 [Snack](https://snack.expo.dev/) 在线编辑器可以零配置随手试代码。

## 关于 RN 版本

本资料对应 **React Native 0.86**，该版本已**默认启用新架构（New Architecture）**。新架构（JSI / Fabric / TurboModules）对初学者基本透明，了解其存在即可，不必一开始深究——详见 [11-进阶主题](./11-进阶主题.md)。
