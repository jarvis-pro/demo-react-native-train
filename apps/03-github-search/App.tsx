/* ============================================================================
 * 练习 3 · GitHub 用户搜索 🟡  (需求与验收见 docs/实战练习.md)
 * ----------------------------------------------------------------------------
 * 目标:输入关键字 → fetch GitHub API → FlatList 展示结果,带 loading 和错误处理。
 *
 * 这是「填空式脚手架」:类型、state、UI 骨架都搭好了,核心逻辑留给你填(找 TODO)。
 * 你要练的是这条链路:受控输入 → 异步请求 → 三种状态(加载中/出错/有数据)的渲染。
 *
 * 卡住了 → 看 apps/00-demo/App.tsx(受控 TextInput、FlatList、Pressable 都有),
 *          fetch/async 看 docs/07-网络请求.md,FlatList 看 docs/05-列表与滚动.md。
 * ========================================================================== */

import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AppButton } from '@rn-train/ui';

// GitHub 搜索接口返回的用户长这样(只列我们用得到的字段)。
type GitHubUser = { id: number; login: string; avatar_url: string };

export default function App() {
  const [query, setQuery] = useState(''); // 受控输入框的文字
  const [users, setUsers] = useState<GitHubUser[]>([]); // 搜索结果
  const [loading, setLoading] = useState(false); // 是否请求中
  const [error, setError] = useState<string | null>(null); // 出错信息(null=没错)

  // ---- 核心逻辑:发起搜索 ----
  const search = async () => {
    const q = query.trim();
    if (!q) return;

    setLoading(true);
    setError(null);
    try {
      // TODO 1:fetch GitHub 接口。URL:
      //   `https://api.github.com/search/users?q=${encodeURIComponent(q)}`
      //   const res = await fetch(...)
      //   if (!res.ok) throw new Error(`请求失败:${res.status}`)
      //   const json = await res.json()
      //   返回结构是 { items: GitHubUser[] }
      // TODO 2:把结果写进 state:setUsers(json.items)
    } catch (e) {
      // TODO 3:出错时 setError(...)。e 可能是网络错误,也可能是上面 throw 的。
      setError('搜索失败,请重试');
    } finally {
      // 不管成功失败,都要结束 loading。finally 最适合放这。
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.heading}>GitHub 用户搜索</Text>

      {/* 搜索栏:受控 TextInput + 按钮 */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="输入用户名,如 facebook"
          value={query}
          onChangeText={setQuery} // ⚠️ RN 是 onChangeText(直接给文字)
          onSubmitEditing={search} // 键盘回车也触发搜索
          autoCapitalize="none"
          returnKeyType="search"
        />
        <AppButton title="搜索" onPress={search} />
      </View>

      {/* ===== 三种状态的渲染。按优先级:加载中 > 出错 > 列表 ===== */}
      {loading ? (
        // 加载中:转圈。ActivityIndicator 就是 RN 的 loading 菊花。
        <ActivityIndicator style={{ marginTop: 32 }} size="large" />
      ) : error ? (
        // 出错:显示错误文字
        <Text style={styles.error}>{error}</Text>
      ) : (
        // 有数据(或还没搜):用 FlatList 渲染
        <FlatList
          data={users}
          // TODO 4:keyExtractor。每项要一个稳定的字符串 key。
          //   keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.empty}>没有结果。试着搜一个用户名。</Text>
          }
          // TODO 5:renderItem。每项渲染 头像(Image) + 用户名(Text)。
          //   包在 <Pressable onPress={() => console.log(item.login)}> 里(验收要求可点击)。
          //   结构参照 00-demo 里的 TaskRow。
          renderItem={({ item }) => (
            <Text style={styles.placeholder}>{item.login}</Text>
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
  },
  heading: { fontSize: 22, fontWeight: '700', color: '#111', marginBottom: 12 },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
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
  list: { gap: 10, paddingBottom: 24 },
  empty: { textAlign: 'center', color: '#99a', marginTop: 32 },
  error: { textAlign: 'center', color: '#d33', marginTop: 32 },
  placeholder: { fontSize: 16, color: '#222', paddingVertical: 8 }, // 占位,实现 renderItem 后删
  // 实现 renderItem 时你大概会用到这些(可自行增删):
  avatar: { width: 40, height: 40, borderRadius: 20 },
  username: { fontSize: 16, fontWeight: '500', color: '#222' },
});
