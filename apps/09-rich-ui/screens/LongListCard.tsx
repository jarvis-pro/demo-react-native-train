/* 展品 (b) · FlashList 长列表
 * 目标:用 @shopify/flash-list 渲染一个长列表 —— 它是 FlatList 的高性能替代,
 * API 几乎一样(data / renderItem / keyExtractor)。
 *
 * 数据、容器、keyExtractor 都给好了,你要填的是 renderItem(TODO 1)。
 *
 * 参考:docs/15-富UI组件生态.md 第 2 节;FlatList 的对照见 docs/05-列表与滚动.md。
 * ⚠️ v2 已不再需要 estimatedItemSize(v1 才要),所以这里不写它。 */

import { StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Card } from '@rn-train/ui';

type Row = { id: string; title: string };

// 造 200 条数据,体现「长列表」—— FlashList 只渲染可见的那几行。
const DATA: Row[] = Array.from({ length: 200 }, (_, i) => ({
  id: String(i),
  title: `第 ${i + 1} 行`,
}));

export default function LongListCard() {
  return (
    <Card style={styles.card}>
      <Text style={styles.title}>(b) FlashList · 长列表(200 条)</Text>

      {/* ⚠️ FlashList 自带滚动,且不会自己撑开高度 —— 给它一个固定高度的容器,
          当成「展品」嵌在外层 ScrollView 里看(详见 docs/05 末尾的嵌套提醒)。 */}
      <View style={styles.listBox}>
        <FlashList
          data={DATA}
          // 和 FlatList 一样:为每行生成稳定 key。
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={styles.sep} />}
          // TODO 1:renderItem。和 FlatList 同款签名:({ item }) => 组件。
          //   渲染 item.title 即可,例如:
          //     renderItem={({ item }) => (
          //       <Text style={styles.row}>{item.title}</Text>
          //     )}
          //   想进阶可参考 00-demo 的 TaskRow 做更丰富的行。
          renderItem={({ item }) => (
            <Text style={styles.row}>{item.title}</Text>
          )}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#111' },
  listBox: { height: 220, borderRadius: 8, overflow: 'hidden' },
  row: {
    paddingVertical: 12,
    paddingHorizontal: 4,
    fontSize: 15,
    color: '#222',
  },
  sep: { height: 1, backgroundColor: '#eee' },
});
