/* ============================================================================
 * 练习 1 · 个人名片页 🟢  (需求与验收见 docs/实战练习.md)
 * ----------------------------------------------------------------------------
 * 目标:用 View / Text / Image 做一个静态名片页。纯布局,不涉及交互和状态。
 *
 * 这是「填空式脚手架」:数据和文件骨架已经给好,你只要按 TODO 把 UI 填进去。
 * 卡住了 → 看 apps/00-demo/App.tsx 的顶部区域(它就是 Image + Text + View 布局),
 *          或回看 docs/03-核心组件.md、docs/04-样式与布局.md。
 * 别抄完整答案——自己摆一遍布局才记得住。
 * ========================================================================== */

import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet, Text, View } from 'react-native';

// 名片数据已经给好,直接用。也可以改成你自己的信息。
const PROFILE = {
  name: '张三',
  title: 'React / React Native 开发者',
  avatar: 'https://i.pravatar.cc/200?img=12', // 网络头像(随机占位图)
  info: [
    { label: '城市', value: '上海' },
    { label: '职业', value: '前端工程师' },
    { label: '邮箱', value: 'zhangsan@example.com' },
  ],
};

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      {/* TODO 1:头像。用 <Image source={{ uri: PROFILE.avatar }} style={styles.avatar} />
          记得 styles.avatar 要给 width/height(网络图不给尺寸不显示)。
          想要圆形:borderRadius 设为宽度的一半。 */}

      {/* TODO 2:姓名和头衔。用两个 <Text>,分别套 styles.name / styles.title。 */}

      {/* TODO 3:信息行。PROFILE.info 是数组,用 .map() 渲染。
          每一行是一个横排的 <View>(flexDirection:'row'),
          左边 label、右边 value,各包在 <Text> 里。记得给 key。 */}

      {/* 把上面三块摆出来、无报错、能在模拟器里看到,这题就算过了。
          先别追求好看,先让元素出现;出现之后再调 styles 里的间距和颜色。 */}
    </View>
  );
}

const styles = StyleSheet.create({
  // 容器已给好。下面带 (TODO) 的样式目前是空的,等你按需要填值。
  screen: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center', // 子元素水平居中
    paddingTop: 96,
    paddingHorizontal: 24,
    gap: 16,
  },
  avatar: {
    // TODO:width / height / borderRadius
  },
  name: { fontSize: 24, fontWeight: '700', color: '#111' },
  title: { fontSize: 15, color: '#667' },
  infoRow: {
    // TODO:flexDirection:'row' + 两个 Text 之间的间距/对齐
  },
  infoLabel: { color: '#99a', width: 64 },
  infoValue: { color: '#222', fontWeight: '500' },
});
