import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

// 练习 3 · GitHub 用户搜索(详见 /docs/实战练习.md)
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>练习 3 · GitHub 用户搜索</Text>
      <Text style={styles.hint}>
        TextInput 受控输入 + fetch 请求 + FlatList 渲染结果,带 loading
        与错误处理。
      </Text>
      <Text style={styles.hint}>需求与验收标准见 docs/实战练习.md</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  title: { fontSize: 20, fontWeight: '600' },
  hint: { fontSize: 14, color: '#666', textAlign: 'center' },
});
