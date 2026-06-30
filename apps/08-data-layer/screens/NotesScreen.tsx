/* 笔记 / 记账列表页 · TODO 区在下方。
 * 目标:用 TanStack Query 管理本地 SQLite 数据 ——
 *   读取列表(useQuery)→ FlatList 展示 → 新增一条(useMutation)→
 *   长按删除(useMutation)→ 写入后 invalidate 让列表自动刷新。
 *
 * SQLite 助手(listNotes / createNote / deleteNote)已在 ../db.ts 写好,
 * 你只要把它们接到 Query 的 queryFn / mutationFn 上,并在写入成功后
 * invalidateQueries 即可。每处怎么写见对应 TODO,完整范例见 docs/14。 */

import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AppButton, Card } from '@rn-train/ui';

import { createNote, deleteNote, listNotes } from '../db';
import type { Note } from '../types';

// 整个页面的数据都挂在这个 queryKey 上。新增/删除后 invalidate 它即可刷新。
const NOTES_KEY = ['notes'];

export default function NotesScreen() {
  // useQueryClient 拿到 App.tsx 里那个全局 client,用于 invalidateQueries。
  const queryClient = useQueryClient();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  // ---- 读取:useQuery 包 SQLite 查询 ----
  const {
    data: notes,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: NOTES_KEY,
    // TODO 1:queryFn 直接返回 db.ts 的 listNotes(它返回 Promise<Note[]>)。
    //   参考 docs/14 第六节:queryFn 不关心数据源,读 SQLite 和读网络一样。
    //   queryFn: listNotes,
    queryFn: async (): Promise<Note[]> => {
      return []; // 占位:接上 listNotes 后删掉这行
    },
  });

  // ---- 新增:useMutation 包 SQLite 写入,成功后 invalidate ----
  const addMutation = useMutation({
    // TODO 2:mutationFn 调 createNote(input.title, input.amount)。
    //   mutationFn: (input: { title: string; amount: number }) =>
    //     createNote(input.title, input.amount),
    mutationFn: async (_input: { title: string; amount: number }) => {
      return 0; // 占位:接上 createNote 后删掉这行
    },
    onSuccess: () => {
      // TODO 3:让 NOTES_KEY 失效 → useQuery 自动重查 → 列表刷新。
      //   queryClient.invalidateQueries({ queryKey: NOTES_KEY });
      setTitle('');
      setAmount('');
    },
  });

  // ---- 删除:useMutation 包 SQLite 删除,成功后 invalidate ----
  const removeMutation = useMutation({
    // TODO 4:mutationFn 调 deleteNote(id)。
    //   mutationFn: (id: number) => deleteNote(id),
    mutationFn: async (_id: number) => {
      return 0; // 占位:接上 deleteNote 后删掉这行
    },
    onSuccess: () => {
      // TODO 5:同样 invalidateQueries({ queryKey: NOTES_KEY })。
    },
  });

  const onAdd = () => {
    const t = title.trim();
    const n = Number(amount);
    if (!t || Number.isNaN(n)) return; // 简单校验:标题非空、金额是数字
    addMutation.mutate({ title: t, amount: n });
  };

  // 合计(由当前已加载的数据算出)
  const total = (notes ?? []).reduce((sum, x) => sum + x.amount, 0);

  return (
    <View style={styles.screen}>
      <Card style={styles.summary}>
        <Text style={styles.summaryLabel}>合计</Text>
        <Text style={styles.summaryValue}>¥{total.toFixed(2)}</Text>
      </Card>

      {/* 新增表单:标题 + 金额 + 按钮 */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="标题,如 午餐"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, styles.amountInput]}
          placeholder="金额"
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
        />
        <AppButton
          title={addMutation.isPending ? '…' : '新增'}
          onPress={onAdd}
        />
      </View>

      {/* 三种状态:加载中 > 出错 > 列表 */}
      {isPending ? (
        <ActivityIndicator style={{ marginTop: 32 }} size="large" />
      ) : isError ? (
        <Text style={styles.error}>出错了:{error.message}</Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.empty}>还没有记录,在上面加一条吧。</Text>
          }
          renderItem={({ item }) => (
            // 长按删除:调删除 mutation(写入后 invalidate 会自动刷新列表)
            <Pressable onLongPress={() => removeMutation.mutate(item.id)}>
              <Card style={styles.row}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowAmount}>¥{item.amount.toFixed(2)}</Text>
              </Card>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f7',
    paddingTop: 64,
    paddingHorizontal: 16,
    gap: 12,
  },
  summary: { alignItems: 'center', gap: 4 },
  summaryLabel: { color: '#778', fontSize: 13 },
  summaryValue: { color: '#111', fontSize: 28, fontWeight: '700' },
  form: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#dde',
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  amountInput: { flex: 0, width: 90 },
  list: { gap: 10, paddingTop: 4, paddingBottom: 24 },
  empty: { textAlign: 'center', color: '#99a', marginTop: 32 },
  error: { textAlign: 'center', color: '#d33', marginTop: 32 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowTitle: { fontSize: 16, color: '#222' },
  rowAmount: { fontSize: 16, fontWeight: '600', color: '#e4572e' },
});
