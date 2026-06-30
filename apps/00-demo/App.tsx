/* ============================================================================
 * 练习 0 · 范例 App(先抄一遍跑通,再做练习 1~5)
 * ----------------------------------------------------------------------------
 * 这是一个「可运行的参照实现」,不是要你做的题。一个迷你「学习清单」app:
 * 输入框加条目 → 列表展示 → 点一下切换完成 → 长按删除。
 *
 * 麻雀虽小,五脏俱全。它把后面 5 个练习要用的「地基」全用了一遍:
 *   View / Text / Image · StyleSheet · Flexbox · ScrollView 与 FlatList ·
 *   受控 TextInput · Pressable 按压反馈 · useState · 条件渲染 · 共享组件库。
 *
 * 怎么用:
 *   1) `pnpm 00` 跑起来,在模拟器里点一点,感受一下交互。
 *   2) 回到这个文件,从上往下读注释。重点看标了「⚠️ 和 Web 不一样」的地方。
 *   3) 试着改点东西(颜色、加一个字段、换个布局方向),改完热重载立刻看到效果。
 *   4) 然后去 docs/实战练习.md 做练习 1。练习里的脚手架会让你「填空」,
 *      填不出来的时候,答案的「形状」就在这个文件里。
 * ========================================================================== */

import { useState } from 'react';
// ⚠️ 和 Web 不一样:没有 div/span/p/img/button。一切 UI 都从 'react-native' 导入,
// 最终会被翻译成真正的原生视图(iOS 的 UIView、Android 的 ViewGroup)。
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
// 跨 app 复用的共享组件(monorepo 里直接引源码,见 packages/ui)。
import { AppButton, Card } from '@rn-train/ui';

// ---- 数据模型 ----------------------------------------------------------------
// TypeScript 类型。React 老手对这部分应该很熟,RN 这里和 Web 完全一致。
type Task = { id: string; text: string; done: boolean };

const INITIAL_TASKS: Task[] = [
  { id: '1', text: '读完 03 核心组件', done: true },
  { id: '2', text: '跑通这个范例 app', done: false },
  { id: '3', text: '开始做练习 1', done: false },
];

export default function App() {
  // useState 和 Web 上一模一样。状态变了 → 重新渲染,这是 React 的老规矩。
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [draft, setDraft] = useState(''); // 输入框当前文字

  const addTask = () => {
    const text = draft.trim();
    if (!text) return; // 空的不加
    // ⚠️ 不可变更新:和 Web React 一样,不要 push 改原数组,要生成新数组。
    setTasks((prev) => [
      // 用文字+长度凑个够用的 id(真实项目里用 crypto.randomUUID 之类)。
      { id: `${Date.now()}`, text, done: false },
      ...prev,
    ]);
    setDraft(''); // 清空输入框
  };

  const toggle = (id: string) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );

  const remove = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    // ⚠️ 和 Web 不一样:最外层几乎总是一个 flex:1 的 View,把整屏撑满。
    // RN 没有「文档流」,不写 flex:1 容器可能高度塌成 0、什么都看不到。
    <View style={styles.screen}>
      {/* expo-status-bar:控制顶部系统状态栏(时间/电量那条)的样式 */}
      <StatusBar style="dark" />

      {/* ===== 顶部:Image + Text。演示 View 做布局、Text 包文字 ===== */}
      {/* ⚠️ 和 Web 不一样:任何一段文字都必须包在 <Text> 里,
          直接把字符串塞进 <View> 会直接报错。 */}
      <View style={styles.header}>
        <Image
          // 网络图用 { uri }；本地图用 require('./assets/x.png')。
          // ⚠️ 和 Web 不一样:网络图必须显式给宽高,否则尺寸为 0 不显示。
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.logo}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>我的学习清单</Text>
          <Text style={styles.subtitle}>
            还剩 {remaining} 项 · 共 {tasks.length} 项
          </Text>
        </View>
      </View>

      {/* ===== 输入区:受控 TextInput + 按钮。flexDirection:'row' 横排 ===== */}
      {/* ⚠️ 和 Web 不一样:Flexbox 默认方向是 column(竖排)!
          要横着排,必须显式写 flexDirection: 'row'。这是 Web 老手最常踩的坑。 */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="添加一项任务…"
          value={draft} // 受控:value 来自 state
          onChangeText={setDraft} // ⚠️ RN 用 onChangeText(直接给文字),不是 onChange(e)
          onSubmitEditing={addTask} // 键盘上的「完成/回车」也能提交
          returnKeyType="done"
        />
        {/* AppButton 来自共享组件库;它内部就是一个 Pressable */}
        <AppButton title="添加" onPress={addTask} />
      </View>

      {/* ===== 列表:FlatList 才是 RN 渲染长列表的正解 ===== */}
      {/* ⚠️ 和 Web 不一样:别用 .map() 渲染长列表。FlatList 只渲染可见项,
          长列表才不卡。短的、不滚动的内容才用 ScrollView/.map()(见文件末尾)。 */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id} // 相当于 Web 里的 key
        contentContainerStyle={styles.listContent}
        // 列表为空时显示什么
        ListEmptyComponent={
          <Text style={styles.empty}>还没有任务,在上面加一条吧。</Text>
        }
        // 每一项怎么渲染。renderItem 拿到 { item },返回一个组件。
        renderItem={({ item }) => (
          <TaskRow task={item} onToggle={toggle} onRemove={remove} />
        )}
      />
    </View>
  );
}

// ---- 子组件:一条任务 --------------------------------------------------------
// 把列表项抽成独立组件是好习惯(练习 2 会要求你抽 ProductCard)。
function TaskRow({
  task,
  onToggle,
  onRemove,
}: {
  task: Task;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  return (
    // Pressable 是 RN 里「可点击区域」的通用方案(取代 Web 的 onClick)。
    // 它能感知按下状态:下面用 ({ pressed }) => style 做按压反馈。
    <Pressable
      onPress={() => onToggle(task.id)}
      onLongPress={() => onRemove(task.id)} // 长按删除——移动端特有的交互
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      {/* Card 来自共享组件库:圆角 + 内边距 + 跨平台阴影 */}
      <Card style={styles.rowCard}>
        {/* 一个简易复选框:done 时显示 ✓。条件渲染和 Web 一样用 && / 三元 */}
        <View style={[styles.checkbox, task.done && styles.checkboxDone]}>
          {task.done && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={[styles.rowText, task.done && styles.rowTextDone]}>
          {task.text}
        </Text>
      </Card>
    </Pressable>
  );
}

/* ============================================================================
 * 关于 ScrollView vs FlatList(练习 2 用前者,练习 3/4/5 用后者):
 *   - ScrollView:一次性渲染所有子节点。适合「内容不多、不确定会不会超屏」的
 *     静态页面(比如一个设置页、一张长名片)。写法是 <ScrollView>{...}</ScrollView>
 *     里面直接放子组件或 .map()。
 *   - FlatList:数据驱动 + 懒渲染(只渲染可见项)。适合「条目多、可变」的列表。
 *     上面用的就是它。
 *
 * 一个 ScrollView 的样子(本范例没用到,留作对照):
 *
 *   <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
 *     {items.map((it) => (
 *       <Card key={it.id}><Text>{it.name}</Text></Card>
 *     ))}
 *   </ScrollView>
 * ========================================================================== */

// ---- 样式 --------------------------------------------------------------------
// ⚠️ 和 Web 不一样的几点:
//   · 样式是 JS 对象,不是 CSS 字符串。属性名用驼峰(backgroundColor 不是 background-color)。
//   · 数值默认单位是「与密度无关像素」,不写 px。
//   · 没有级联/继承(Text 的颜色不会自动传给子 Text),没有选择器,没有媒体查询。
//   · style 可以传数组:[a, b, 条件 && c],后面的覆盖前面的——这就是「条件样式」。
const styles = StyleSheet.create({
  screen: {
    flex: 1, // 撑满全屏
    backgroundColor: '#f2f4f7',
    paddingTop: 64, // 简单避开顶部状态栏(练习 4 会用 SafeAreaView 更优雅地处理)
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row', // 横排:图标 + 文字
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  logo: { width: 48, height: 48 }, // 网络图必须给宽高
  title: { fontSize: 22, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 13, color: '#667', marginTop: 2 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  input: {
    flex: 1, // 占满按钮之外的剩余宽度
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#dde',
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  listContent: { gap: 10, paddingBottom: 24 },
  empty: { textAlign: 'center', color: '#99a', marginTop: 32 },
  row: {}, // Pressable 外层(留空,样式都在 Card 上)
  rowPressed: { opacity: 0.6 }, // 按下时整行变淡——这就是按压反馈
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: { backgroundColor: '#2563eb' },
  checkmark: { color: '#fff', fontSize: 14, fontWeight: '700' },
  rowText: { flex: 1, fontSize: 16, color: '#222' },
  rowTextDone: {
    textDecorationLine: 'line-through', // ⚠️ RN 写法,不是 CSS 的 text-decoration
    color: '#9aa',
  },
});
