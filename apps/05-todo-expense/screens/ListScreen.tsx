/* 列表页 · TODO 区在下方。
 * 目标:打开时从 storage 加载记录 → FlatList 展示 → 能删除 → 顶部有「合计」和「+新增」。
 * 至少一处动画(验收要求):比如新增项淡入、或删除时缩放退出(Reanimated)。
 *
 * 参考:FlatList/Pressable 见 00-demo;AsyncStorage 见同目录 storage.ts;
 *       动画见 docs/11-进阶主题.md;导航跳转见 docs/08。 */

import { useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Card, AppButton } from '@rn-train/ui';

import type { RootStackParamList } from '../App';
import { loadExpenses, saveExpenses } from '../storage';
import type { Expense } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'List'>;

export default function ListScreen({ navigation }: Props) {
  const [items, setItems] = useState<Expense[]>([]);

  // TODO 1:首次加载 + 每次回到本页时,从 storage 读数据写进 state。
  //   提示:用 useFocusEffect 比 useEffect 好——从「新增页」返回时能自动刷新。
  //   useFocusEffect(useCallback(() => { loadExpenses().then(setItems) }, []))
  //   (useEffect(() => { loadExpenses().then(setItems) }, []) 也能先跑通,
  //    只是新增后回来不会自动刷新。)

  const remove = async (id: string) => {
    // TODO 2:删除。先算出新列表,setItems(新列表),再 saveExpenses(新列表) 落盘。
    //   const next = items.filter((x) => x.id !== id)
    //   setItems(next); await saveExpenses(next)
  };

  // 合计金额(验收/加分:可展示统计)
  const total = items.reduce((sum, x) => sum + x.amount, 0);

  return (
    <View style={styles.screen}>
      <Card style={styles.summary}>
        <Text style={styles.summaryLabel}>本月合计</Text>
        <Text style={styles.summaryValue}>¥{total.toFixed(2)}</Text>
      </Card>

      <AppButton
        title="+ 新增一笔"
        onPress={() => navigation.navigate('Add')}
      />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>还没有记录,点上面新增一笔。</Text>
        }
        renderItem={({ item }) => (
          // TODO 3:渲染一条记录:标题 + 金额,长按或点按钮删除(调 remove(item.id))。
          // TODO 4(动画):给这一项加入场/退场动画。最简单用 Reanimated 的
          //   Animated.View + entering={FadeIn} / exiting={FadeOut}
          //   (import Animated, { FadeIn, FadeOut } from 'react-native-reanimated')。
          <Card style={styles.row}>
            <Text style={styles.rowTitle}>{item.title}</Text>
            <Text style={styles.rowAmount}>¥{item.amount.toFixed(2)}</Text>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f2f4f7', padding: 16, gap: 12 },
  summary: { alignItems: 'center', gap: 4 },
  summaryLabel: { color: '#778', fontSize: 13 },
  summaryValue: { color: '#111', fontSize: 28, fontWeight: '700' },
  list: { gap: 10, paddingTop: 4, paddingBottom: 24 },
  empty: { textAlign: 'center', color: '#99a', marginTop: 32 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowTitle: { fontSize: 16, color: '#222' },
  rowAmount: { fontSize: 16, fontWeight: '600', color: '#e4572e' },
});
