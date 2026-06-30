/* AsyncStorage 持久化助手 —— 这部分已给你写好,当作「AsyncStorage 怎么用」的范例读。
 *
 * AsyncStorage 是 RN 里最简单的本地存储:键值对、只能存字符串、所有方法都是异步的。
 * 套路就是:存的时候 JSON.stringify,取的时候 JSON.parse。
 * (数据量大或要查询时才上 expo-sqlite,本练习用不到。)
 *
 * 你在 List 页加载时调 loadExpenses(),每次增删改后调 saveExpenses(全量列表)。 */

import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Expense } from './types';

const KEY = 'expenses'; // 存储用的键名

/** 读取全部记录。没有数据(第一次打开)时返回空数组。 */
export async function loadExpenses(): Promise<Expense[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Expense[]) : [];
  } catch {
    // 读失败(数据损坏等)时不崩溃,返回空。
    return [];
  }
}

/** 保存全部记录(覆盖式)。增删改后把最新的整个列表传进来即可。 */
export async function saveExpenses(list: Expense[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}
