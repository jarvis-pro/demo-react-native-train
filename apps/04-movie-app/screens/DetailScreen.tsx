/* 详情页 · TODO 区在下方。
 * 目标:从 route.params 拿到 id → 用 getMovieById 找到电影 → 显示详情。
 * 详情页的「返回」按钮 React Navigation 已经自动给了(顶部左上角)。
 * 参考:route 传参见 docs/08-导航.md。 */

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { RootStackParamList } from '../App';
import { getMovieById } from '../data/movies';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  // TODO 1:从路由参数取出 id。 const { id } = route.params
  // TODO 2:用 id 找到电影。 const movie = getMovieById(id)
  //   找不到时(理论上不会)可以显示一句「未找到」。

  // 占位:删掉这块,换成下面的真实内容。
  return (
    <View style={styles.center}>
      <Text>在这里显示 route.params.id 对应的电影详情。</Text>
    </View>
  );

  // 实现后大致长这样(自己写,别直接抄):
  //   return (
  //     <ScrollView contentContainerStyle={styles.content}>
  //       <Image source={{ uri: movie.poster }} style={styles.poster} />
  //       <Text style={styles.title}>{movie.title}（{movie.year}）</Text>
  //       <Text style={styles.rating}>⭐ {movie.rating}</Text>
  //       <Text style={styles.overview}>{movie.overview}</Text>
  //     </ScrollView>
  //   )
  // 加分:用 navigation.setOptions({ title: movie.title }) 把顶部标题改成片名。
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  content: { padding: 20, gap: 12, alignItems: 'center' },
  poster: { width: 200, height: 300, borderRadius: 12 },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
    textAlign: 'center',
  },
  rating: { fontSize: 16, color: '#e4572e', fontWeight: '600' },
  overview: { fontSize: 15, lineHeight: 22, color: '#445' },
});
