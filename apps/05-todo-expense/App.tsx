import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

// 练习 5 · Todo / 记账(综合)(详见 /docs/实战练习.md)
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>练习 5 · Todo / 记账(综合)</Text>
      <Text style={styles.hint}>
        综合:CRUD + AsyncStorage 持久化 + Animated 动画 + 多页面导航 +
        一个组件测试。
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
