import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

// 练习 2 · 商品卡片列表(详见 /docs/实战练习.md)
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>练习 2 · 商品卡片列表</Text>
      <Text style={styles.hint}>
        用 ScrollView + Flexbox 还原商品卡片;把卡片抽成 ProductCard 组件。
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
