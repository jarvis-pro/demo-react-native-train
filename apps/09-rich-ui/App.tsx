/* ============================================================================
 * 练习 9 · 富 UI 组件展厅 🟡  (配套文档 docs/15-富UI组件生态.md)
 * ----------------------------------------------------------------------------
 * 目标:在一个页面里串起三个最高频的「富 UI」第三方库,各做一小块:
 *   (a) react-native-svg     —— 用 SVG 画一个迷你柱状图
 *   (b) @shopify/flash-list  —— 用 FlashList 渲染一个长列表(FlatList 的高性能替代)
 *   (c) react-native-webview —— 用 WebView 嵌一段网页 / 本地 HTML
 *
 * 这是「填空式脚手架」:数据、容器、组件骨架都搭好了,三个库的核心
 * (SVG 的坐标计算、FlashList 的 renderItem、WebView 的 source/通信)留给你填。
 * 每块的 TODO 都指明了去 docs/15 的哪一节找答案。
 *
 * 卡住了 → 先读 docs/15-富UI组件生态.md;FlatList 对照 docs/05;
 *          App/screens 的拆分与样式风格对照 apps/00-demo。
 * ========================================================================== */

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import BarChartCard from './screens/BarChartCard';
import LongListCard from './screens/LongListCard';
import WebViewCard from './screens/WebViewCard';

export default function App() {
  return (
    // 外层用 ScrollView 把三块「展品」竖向排开。
    // ⚠️ 注意:第 (b) 块的 FlashList 自带滚动,这里给它固定高度、当成展品看,
    //    不要让两个滚动容器互相打架(详见 docs/05 末尾的提醒)。
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>富 UI 组件展厅</Text>
        <Text style={styles.sub}>
          SVG 图表 · FlashList 长列表 · WebView 网页
        </Text>

        {/* (a) SVG 迷你柱状图 */}
        <BarChartCard />

        {/* (b) FlashList 长列表 */}
        <LongListCard />

        {/* (c) WebView 网页 */}
        <WebViewCard />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f7',
    paddingTop: 64, // 简单避开顶部状态栏(对照 00-demo)
  },
  content: { paddingHorizontal: 16, paddingBottom: 32, gap: 16 },
  heading: { fontSize: 22, fontWeight: '700', color: '#111' },
  sub: { fontSize: 13, color: '#667', marginTop: -8, marginBottom: 4 },
});
