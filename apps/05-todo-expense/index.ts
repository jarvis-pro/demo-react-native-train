// 用到手势/动画时,gesture-handler 需在入口最顶部引入(必须是第一行)。
import 'react-native-gesture-handler';
import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent 等价于 AppRegistry.registerComponent('main', () => App);
// 它确保无论在 Expo Go 还是原生构建中,环境都被正确初始化。
registerRootComponent(App);
