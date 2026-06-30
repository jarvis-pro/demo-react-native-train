import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

// 练习 1 · 个人名片页(详见 /docs/实战练习.md)
// 目标:用 View / Text / Image 做一个静态名片页。先把元素摆出来,再调样式。
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>练习 1 · 个人名片页</Text>
      <Text style={styles.hint}>
        打开 App.tsx 开始:用 Image 放头像、Text 放姓名与简介、View 做布局。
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
