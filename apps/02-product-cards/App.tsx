/* ============================================================================
 * 练习 2 · 商品卡片列表(静态布局)🟢  (需求与验收见 docs/实战练习.md)
 * ----------------------------------------------------------------------------
 * 目标:把写死的商品数组渲染成卡片。用 ScrollView + .map()(本练习专练布局,
 * 不追求性能;长列表的性能写法是 FlatList,练习 3 再用)。
 *
 * 重点练 Flexbox:
 *   ⚠️ flexDirection 默认是 'column'(竖排)。要横排(左图右文、标签横排)
 *      必须显式写 flexDirection: 'row'。这是 Web 老手最常踩的坑。
 *
 * 卡住了 → 看 apps/00-demo/App.tsx(里面有 Card、横排布局、.map() 示例),
 *          或回看 docs/04-样式与布局.md。
 * ========================================================================== */

import { StatusBar } from 'expo-status-bar';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card } from '@rn-train/ui'; // 共享卡片容器:圆角+内边距+阴影,直接用

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  tags: string[];
};

// 商品数据已给好,直接用。
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: '机械键盘',
    price: 399,
    image: 'https://picsum.photos/seed/kb/200',
    tags: ['热销', '包邮'],
  },
  {
    id: '2',
    name: '无线鼠标',
    price: 149,
    image: 'https://picsum.photos/seed/ms/200',
    tags: ['新品'],
  },
  {
    id: '3',
    name: '显示器支架',
    price: 259,
    image: 'https://picsum.photos/seed/arm/200',
    tags: ['人体工学'],
  },
  {
    id: '4',
    name: 'USB-C 扩展坞',
    price: 329,
    image: 'https://picsum.photos/seed/hub/200',
    tags: ['热销'],
  },
  {
    id: '5',
    name: '降噪耳机',
    price: 899,
    image: 'https://picsum.photos/seed/hp/200',
    tags: ['包邮', '24期免息'],
  },
  {
    id: '6',
    name: '桌面台灯',
    price: 199,
    image: 'https://picsum.photos/seed/lamp/200',
    tags: ['护眼'],
  },
];

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.heading}>商品列表</Text>

      {/* ScrollView 让内容可滚动。contentContainerStyle 管「内容」的间距/内边距。 */}
      <ScrollView contentContainerStyle={styles.list}>
        {/* TODO 1:用 PRODUCTS.map(p => <ProductCard key={p.id} item={p} />) 渲染每张卡片。 */}
      </ScrollView>
    </View>
  );
}

// TODO 2:实现这张卡片。
// 要求(验收标准):左图右文(或上图下文)用 Flexbox;价格右对齐;标签横向排列;
//   卡片有圆角/阴影/内边距(直接用 <Card>,阴影它已经做好了)。
function ProductCard({ item }: { item: Product }) {
  return (
    <Card style={styles.card}>
      {/* TODO 2a:商品图。<Image source={{ uri: item.image }} style={styles.thumb} /> */}

      {/* TODO 2b:右侧信息区(名称、价格、标签)。
          提示:外面包一个 flex:1 的 View 让它占满剩余宽度;
          标签用 item.tags.map(...) 横排(flexDirection:'row' + gap)。 */}

      <Text>{item.name}</Text>
      {/* ↑ 这行只是占位,让脚手架不报「空卡片」。实现后按需删改。 */}
    </Card>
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
  list: { gap: 12, paddingBottom: 24 },
  card: {
    // TODO:flexDirection / alignItems / gap —— 决定图和文怎么排
  },
  thumb: {
    // TODO:width / height / borderRadius
  },
  price: { fontSize: 18, fontWeight: '700', color: '#e4572e' }, // 价格强调色
  tagRow: {
    // TODO:flexDirection:'row' + gap,让标签横排
  },
  tag: {
    backgroundColor: '#eef2ff',
    color: '#3949ab',
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: 'hidden', // ⚠️ iOS 上 Text 的 borderRadius 需要配 overflow:'hidden' 才裁切
  },
});
