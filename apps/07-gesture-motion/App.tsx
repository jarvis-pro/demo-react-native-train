/* ============================================================================
 * 练习 7 · 手势与动画练习场 🟡  (配套文档:docs/13-手势与动画.md)
 * ----------------------------------------------------------------------------
 * 一个「手势 + Reanimated 动画」的练习场,三个独立 demo 区块:
 *   (a) ScaleBox    —— 按住触发 spring 缩放(useSharedValue + useAnimatedStyle)
 *   (b) DraggableBox —— 可拖拽方块(Gesture.Pan + GestureDetector,松手弹回)
 *   (c) SwipeList   —— 滑动删除的小列表(Pan 横拖 + withTiming 滑出/复位 + runOnJS)
 *
 * 这是「填空式脚手架」:接线(GestureHandlerRootView / SafeArea / 布局 /
 * sharedValue 声明)都搭好了,**手势回调 + 动画样式的核心逻辑留给你填**(找 TODO,
 * 每处都标了用哪个 API、对应文档第几节)。
 *
 * ⚠️ 三个必须知道的点(详见 docs/13 第 9 节):
 *   1) 最外层必须包 GestureHandlerRootView(已包好,删了手势就全失效)。
 *   2) babel 插件 react-native-worklets/plugin 必须放最后(babel.config.js 已配好)。
 *   3) 手势/动画回调是 worklet,直接写 sharedValue.value;要调 JS 函数(如 setState)
 *      必须用 runOnJS 包裹。
 *
 * 卡住了 → 对着 docs/13 抄;三件套口诀:useSharedValue 存值 → useAnimatedStyle
 *          把值变成样式 → Animated.View(Reanimated 的,不是 RN 内置的)承载。
 * ========================================================================== */

import { useState } from 'react';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  GestureHandlerRootView,
  Gesture,
  GestureDetector,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  FadeIn,
  FadeOut,
  LinearTransition,
} from 'react-native-reanimated';
import { Card } from '@rn-train/ui';

const SCREEN_W = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_W * 0.3; // 横滑超过 30% 屏宽就删除

export default function App() {
  return (
    // ⚠️ 坑 1:Gesture Handler 要求最外层包 GestureHandlerRootView(flex:1),
    //         否则手势完全不响应。这是必须的接线,已给你。
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        {/* SafeAreaView:自动避开刘海/状态栏/底部小白条 */}
        <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
          <StatusBar style="dark" />
          <Text style={styles.heading}>手势与动画练习场</Text>

          {/* ===== (a) 按住缩放 ===== */}
          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>a · 按住缩放(spring)</Text>
            <View style={styles.center}>
              <ScaleBox />
            </View>
          </Card>

          {/* ===== (b) 拖拽方块 ===== */}
          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>b · 拖拽方块(Pan)</Text>
            <View style={styles.dragArea}>
              <DraggableBox />
            </View>
          </Card>

          {/* ===== (c) 滑动删除列表 ===== */}
          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>
              c · 滑动删除(Pan + 布局动画)
            </Text>
            <SwipeList />
          </Card>
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

/* ----------------------------------------------------------------------------
 * (a) ScaleBox:按住时 spring 放大,松开弹回。
 *     练的是基础三件套 + withSpring。参考 docs/13 第 2、3 节。
 * -------------------------------------------------------------------------- */
function ScaleBox() {
  // 共享值:当前缩放倍数。改 .value 不会触发 React 重渲染。
  const scale = useSharedValue(1);

  // TODO 1(动画样式):返回 { transform: [{ scale: scale.value }] }。
  //   useAnimatedStyle 的回调是 worklet,读到的 scale 变化时样式自动重算。
  const animatedStyle = useAnimatedStyle(() => {
    return {};
  });

  return (
    <Pressable
      onPressIn={() => {
        // TODO 2:按下放大到 1.4。用 withSpring 包目标值:
        //   scale.value = withSpring(1.4);
      }}
      onPressOut={() => {
        // TODO 3:松开弹回 1:scale.value = withSpring(1);
      }}
    >
      <Animated.View style={[styles.scaleBox, animatedStyle]}>
        <Text style={styles.boxLabel}>按住我</Text>
      </Animated.View>
    </Pressable>
  );
}

/* ----------------------------------------------------------------------------
 * (b) DraggableBox:拖着走,松手弹回原点。
 *     练的是 Gesture.Pan + GestureDetector + 共享值。参考 docs/13 第 6 节。
 *     诀窍:onBegin 记下起始偏移,onUpdate = 起始偏移 + 本次位移(能累加不跳回)。
 * -------------------------------------------------------------------------- */
function DraggableBox() {
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);
  // 记录本次手势开始时的位置,作为 onUpdate 的累加基准。
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);

  const pan = Gesture.Pan()
    .onBegin(() => {
      // TODO 4:把当前 offset 存进 start,作为本次拖拽的基准:
      //   startX.value = offsetX.value; startY.value = offsetY.value;
    })
    .onUpdate((e) => {
      // TODO 5:offset = 起始位置 + 本次位移(e.translationX/Y):
      //   offsetX.value = startX.value + e.translationX;
      //   offsetY.value = startY.value + e.translationY;
    })
    .onEnd(() => {
      // TODO 6:松手用弹簧回到原点(想停在松手处就删掉这两行):
      //   offsetX.value = withSpring(0); offsetY.value = withSpring(0);
    });

  // TODO 7(动画样式):返回 transform: [{ translateX: offsetX.value },
  //   { translateY: offsetY.value }]。
  const style = useAnimatedStyle(() => {
    return {};
  });

  return (
    // ⚠️ 要响应手势的视图,必须用 GestureDetector 包住。
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.dragBox, style]} />
    </GestureDetector>
  );
}

/* ----------------------------------------------------------------------------
 * (c) SwipeList:横滑列表项,过阈值滑出删除,否则复位。
 *     列表数据 + 删除在这里(JS 线程),逐行的手势在 SwipeRow 里。参考 docs/13 第 7 节。
 * -------------------------------------------------------------------------- */
function SwipeList() {
  const [items, setItems] = useState(['牛奶', '面包', '鸡蛋', '咖啡']);

  const remove = (text: string) =>
    setItems((prev) => prev.filter((x) => x !== text));

  return (
    <View style={styles.list}>
      {items.length === 0 ? (
        <Text style={styles.empty}>都删完了,刷新重来。</Text>
      ) : (
        items.map((it) => (
          // entering/exiting/layout:新增淡入、删除淡出、其余项平滑补位(docs/13 第 8 节)。
          <Animated.View
            key={it}
            entering={FadeIn}
            exiting={FadeOut}
            layout={LinearTransition}
          >
            <SwipeRow text={it} onDelete={() => remove(it)} />
          </Animated.View>
        ))
      )}
    </View>
  );
}

/* 单行:横向拖动 → 过阈值滑出并删除,否则复位。 */
function SwipeRow({ text, onDelete }: { text: string; onDelete: () => void }) {
  const translateX = useSharedValue(0);

  const pan = Gesture.Pan()
    // activeOffsetX:横向移动超过 10px 才激活,避免和纵向滚动/点击打架。
    .activeOffsetX([-10, 10])
    .onUpdate((e) => {
      // TODO 8:跟手平移:translateX.value = e.translationX;
    })
    .onEnd((e) => {
      // TODO 9:过阈值就滑出屏幕,动画结束后删除;否则复位。
      //   ⚠️ 删除要回 JS 线程,必须 runOnJS(见 docs/13 第 9 节坑 3)。
      //   if (Math.abs(e.translationX) > SWIPE_THRESHOLD) {
      //     const dir = e.translationX > 0 ? 1 : -1;
      //     translateX.value = withTiming(dir * SCREEN_W, { duration: 200 }, () => {
      //       runOnJS(onDelete)();
      //     });
      //   } else {
      //     translateX.value = withTiming(0);
      //   }
    });

  // TODO 10(动画样式):返回 transform: [{ translateX: translateX.value }]。
  const style = useAnimatedStyle(() => {
    return {};
  });

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.row, style]}>
        <Text style={styles.rowText}>{text}</Text>
        <Text style={styles.rowHint}>← 左右滑删除</Text>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f7',
    paddingHorizontal: 16,
    gap: 14,
  },
  heading: { fontSize: 22, fontWeight: '700', color: '#111', marginTop: 8 },
  section: { gap: 12 },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: '#334' },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  scaleBox: {
    width: 120,
    height: 120,
    borderRadius: 16,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxLabel: { color: '#fff', fontWeight: '600' },
  dragArea: {
    height: 180,
    borderRadius: 12,
    backgroundColor: '#eef1f6',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  dragBox: {
    width: 90,
    height: 90,
    borderRadius: 16,
    backgroundColor: '#e4572e',
  },
  list: { gap: 8 },
  empty: { textAlign: 'center', color: '#99a', paddingVertical: 16 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#e3e6ec',
  },
  rowText: { fontSize: 16, color: '#222' },
  rowHint: { fontSize: 12, color: '#aab' },
});
