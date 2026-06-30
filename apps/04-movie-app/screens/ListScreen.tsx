/* 列表页 · TODO 区在下方。
 * 目标:用 FlatList 列出 MOVIES,每项可点击 → 跳到详情页并把 id 传过去。
 * 参考:FlatList 写法见 apps/00-demo/App.tsx;导航见 docs/08-导航.md。 */

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Card } from '@rn-train/ui';

import type { RootStackParamList } from '../App';
import { MOVIES } from '../data/movies';

// 这个类型让你在组件里拿到带类型的 navigation / route。
type Props = NativeStackScreenProps<RootStackParamList, 'List'>;

export default function ListScreen({ navigation }: Props) {
  return (
    <FlatList
      data={MOVIES}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        // TODO 1:让整项可点击,点击后跳详情并传 id:
        //   <Pressable onPress={() => navigation.navigate('Detail', { id: item.id })}>
        //     ...卡片内容...
        //   </Pressable>
        // TODO 2:卡片里放 海报(Image,用 item.poster)+ 片名/年份/评分(Text)。
        //   横排布局参照 00-demo。下面是占位,替换它。
        <Card style={styles.row}>
          <Text style={styles.title}>{item.title}</Text>
        </Card>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { gap: 12, padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  poster: { width: 56, height: 84, borderRadius: 8 }, // 实现 TODO 2 时给 Image 用
  title: { fontSize: 16, fontWeight: '600', color: '#111' },
  meta: { fontSize: 13, color: '#778' },
});
