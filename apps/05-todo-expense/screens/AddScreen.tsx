/* 新增页 · TODO 区在下方。
 * 目标:填「项目名 + 金额」→ 校验 → 存进 storage → 返回列表页(列表自动刷新)。
 *
 * 校验(验收要求):标题不能为空;金额必须是 > 0 的数字。不合格给出提示、不保存。
 * 参考:受控输入见 00-demo;storage 见 ../storage.ts;返回上一页用 navigation.goBack()。 */

import { useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { AppButton } from '@rn-train/ui';

import type { RootStackParamList } from '../App';
import { loadExpenses, saveExpenses } from '../storage';
import type { Expense } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Add'>;

export default function AddScreen({ navigation }: Props) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState(''); // TextInput 永远是字符串,保存时再转 number
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    // TODO 1:校验。
    //   - title.trim() 为空 → setError('请输入项目名'); return
    //   - Number(amount) 不是有效正数 → setError('金额必须是大于 0 的数字'); return
    //     (用 Number.isFinite(n) && n > 0 判断)
    // TODO 2:构造新记录。
    //   const item: Expense = {
    //     id: `${Date.now()}`, title: title.trim(),
    //     amount: Number(amount), createdAt: Date.now(),
    //   }
    // TODO 3:读出旧列表 → 追加 → 保存。
    //   const list = await loadExpenses()
    //   await saveExpenses([item, ...list])
    // TODO 4:返回列表页。navigation.goBack()
    //   (ListScreen 用 useFocusEffect 的话,回去会自动重新加载,看到新记录。)
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.label}>项目名</Text>
      <TextInput
        style={styles.input}
        placeholder="如:午餐"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>金额</Text>
      <TextInput
        style={styles.input}
        placeholder="0.00"
        value={amount}
        onChangeText={setAmount}
        keyboardType="decimal-pad" // ⚠️ 移动端:弹数字键盘,而不是全键盘
      />

      {/* 校验不通过时显示错误 */}
      {error && <Text style={styles.error}>{error}</Text>}

      <View style={{ height: 8 }} />
      <AppButton title="保存" onPress={save} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff', padding: 20, gap: 8 },
  label: { fontSize: 13, color: '#778', marginTop: 8 },
  input: {
    backgroundColor: '#f7f8fa',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#dde',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  error: { color: '#d33', marginTop: 4 },
});
