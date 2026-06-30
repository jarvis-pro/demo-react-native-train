/* 展品 (a) · SVG 迷你柱状图
 * 目标:用 react-native-svg 把下面这组数据画成柱状图。
 *
 * 图表的本质 = 把「数值」映射成「坐标和尺寸」。数据、画布尺寸都给好了,
 * 你要填的是 Rect 的坐标计算(TODO 1)。
 *
 * 参考:docs/15-富UI组件生态.md 第 1 节「用 SVG 画一个迷你柱状图」。 */

import { StyleSheet, Text } from 'react-native';
// ⚠️ Svg 是默认导出(画布根容器);Rect/Circle/Path 等元素是具名导出。
import Svg, { Rect } from 'react-native-svg';
import { Card } from '@rn-train/ui';

// 一周每天的某项数值(比如步数、销量),共 7 个数据点。
const DATA = [40, 80, 55, 95, 30, 70, 60];

// 画布尺寸与排版参数(已给好,直接用)。
const W = 280; // 画布宽
const H = 140; // 画布高
const GAP = 8; // 柱间距
const MAX = Math.max(...DATA); // 归一化用的最大值
// 每根柱的宽度:总宽减去所有间距,再均分。
const BAR_W = (W - GAP * (DATA.length - 1)) / DATA.length;

export default function BarChartCard() {
  return (
    <Card style={styles.card}>
      <Text style={styles.title}>(a) SVG · 迷你柱状图</Text>

      <Svg width={W} height={H}>
        {DATA.map((value, i) => {
          // TODO 1:把数值映射成「柱高 / 坐标」,再返回一个 <Rect />。
          //   提示(见 docs/15 第 1 节):
          //     const barH = (value / MAX) * H        // 先归一化再乘画布高
          //     const x = i * (BAR_W + GAP)           // 第 i 根柱的横坐标
          //     const y = H - barH                    // ⚠️ SVG 原点在左上角,从底部往上算
          //   然后:
          //     return (
          //       <Rect key={i} x={x} y={y} width={BAR_W} height={barH} rx={3} fill="#2563eb" />
          //     );

          // —— 占位:先画一根贴底的细条,实现 TODO 1 后删掉下面这段 ——
          return (
            <Rect
              key={i}
              x={i * (BAR_W + GAP)}
              y={H - 4}
              width={BAR_W}
              height={4}
              fill="#cbd5e1"
            />
          );
        })}
      </Svg>

      <Text style={styles.caption}>数据:{DATA.join(' · ')}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#111' },
  caption: { fontSize: 12, color: '#889' },
});
