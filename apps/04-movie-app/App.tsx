/* ============================================================================
 * 练习 4 · 电影浏览 App(多页面)🟡  (需求与验收见 docs/实战练习.md)
 * ----------------------------------------------------------------------------
 * 目标:列表页 → 详情页 两个页面,用 React Navigation 跳转 + 路由传参。
 *
 * 这是「填空式脚手架」。最容易卡住的部分——导航的「接线」(Provider、
 * 创建 Stack、注册页面、TypeScript 路由类型)——已经给你接好了。
 * 你要填的是各页面的 UI 和「跳转/接参」这两个动作:
 *   · 列表页:点一项 → navigation.navigate('Detail', { id })
 *   · 详情页:用 route.params.id 把对应电影显示出来
 *
 * 文件结构(已建好):
 *   App.tsx              ← 你在这:导航容器 + 路由表 + 类型(已完成)
 *   screens/ListScreen.tsx    ← TODO:用 FlatList 列出电影,点击跳详情
 *   screens/DetailScreen.tsx  ← TODO:读 route.params 显示详情
 *   data/movies.ts            ← 假数据已给好,直接 import
 *
 * 参考:导航见 docs/08-导航.md;FlatList 见 00-demo 和 docs/05。
 * ========================================================================== */

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';

// ⚠️ 路由参数的 TypeScript 类型:每个页面叫什么、跳过去要带什么参数。
// 'List' 不带参数(undefined),'Detail' 必须带一个 id。
// 这个类型会让 navigate('Detail', { id }) 和 route.params 都获得类型检查与自动补全。
export type RootStackParamList = {
  List: undefined;
  Detail: { id: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    // SafeAreaProvider + NavigationContainer 是 React Navigation 的标准外壳,
    // 整个 app 包一次即可。下面注册两个页面到原生栈里。
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="List"
            component={ListScreen}
            options={{ title: '电影' }}
          />
          <Stack.Screen
            name="Detail"
            component={DetailScreen}
            options={{ title: '详情' }} // 也可在 DetailScreen 里用 navigation.setOptions 动态改成片名
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

/* 加分项(验收里的可选项):
 *   底部标签栏「电影 / 收藏」——把上面的 Stack 包进一个
 *   createBottomTabNavigator(@react-navigation/bottom-tabs,已装好)。
 *   平台差异——在某个页面用 Platform.select({ ios: ..., android: ... })
 *   处理一处样式(如标题字体或阴影),见 docs/09。
 */
