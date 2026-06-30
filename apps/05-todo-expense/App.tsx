/* ============================================================================
 * 练习 5 · 记账 / Todo App(综合项目)🔴  (需求与验收见 docs/实战练习.md)
 * ----------------------------------------------------------------------------
 * 这是综合项目,把前面全部学的东西串起来:CRUD + 本地持久化 + 动画 + 多页面 +
 * 输入校验 + 一个组件测试。难度最高,但你已经有 00-demo 和练习 1~4 的基础。
 *
 * 「填空式脚手架」帮你搭好了骨架,核心逻辑找 TODO 自己填:
 *   App.tsx              ← 你在这:导航容器(列表页 + 新增页),已接好
 *   types.ts             ← 数据模型(已给)
 *   storage.ts           ← AsyncStorage 读写助手(已给,当范例读)
 *   screens/ListScreen.tsx  ← TODO:加载/展示/删除 + 一处动画
 *   screens/AddScreen.tsx   ← TODO:表单 + 校验 + 保存后返回
 *   __tests__/ui.test.tsx   ← 已有冒烟测试范例;验收要求你为自己的组件补 1 个测试
 *
 * ⚠️ 数据怎么在两个页面间共享?最简单:状态放在 ListScreen,
 *    用 navigation.navigate 跳到 AddScreen,新增后通过回调或重新从 storage 加载来刷新。
 *    进阶:用 Context 或自定义 hook(useExpenses)托管状态——这是验收里的加分项。
 *
 * 注意:react-native-gesture-handler 要求在 app 入口最外层包 GestureHandlerRootView
 *      (滑动删除手势会用到),已经包好。Reanimated 的 babel 插件也已配置。
 * ========================================================================== */

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import ListScreen from './screens/ListScreen';
import AddScreen from './screens/AddScreen';

export type RootStackParamList = {
  List: undefined;
  Add: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen
              name="List"
              component={ListScreen}
              options={{ title: '记账' }}
            />
            <Stack.Screen
              name="Add"
              component={AddScreen}
              options={{ title: '新增', presentation: 'modal' }} // 以模态弹出,移动端常见
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
