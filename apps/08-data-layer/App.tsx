/* ============================================================================
 * 练习 8 · 数据层与本地存储 🔴  (配套文档:docs/14-数据层与本地存储.md)
 * ----------------------------------------------------------------------------
 * 一个「数据驱动的记账 / 笔记」小 app:数据存在本地 SQLite,用 TanStack Query
 * 管理读取与写入。相比练习 5(AsyncStorage + 手动 loadExpenses 刷新),这里:
 *   - 存储从「键值对」升级为「关系型数据库」(expo-sqlite,见 db.ts)。
 *   - 数据状态交给 TanStack Query:useQuery 读列表、useMutation 增删、
 *     写入后 invalidateQueries 让列表「自动」刷新——不用再手动重新加载。
 *
 * 「填空式脚手架」:SQLite 助手(db.ts)已给全,当范例读;
 *   你要填的是 screens/NotesScreen.tsx 里 useQuery / useMutation 的
 *   queryFn / mutationFn / invalidate(找 TODO,范例见 docs/14 第六节)。
 *
 * 本文件(App.tsx)负责一处「必须的接线」:最外层包 QueryClientProvider,
 * 否则任何 useQuery / useMutation 都会报错。这部分已接好,照着读即可。
 * ========================================================================== */

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';

import NotesScreen from './screens/NotesScreen';

// QueryClient 是缓存的「大脑」,整个 app 共用一个实例。
// ⚠️ 必须在组件外创建(放组件里每次渲染都会新建,缓存全丢)。
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2, // 失败自动重试 2 次
      staleTime: 1000 * 30, // 30 秒保鲜期,期内不重复请求
    },
  },
});

export default function App() {
  return (
    // 最外层包 Provider:所有 useQuery / useMutation 才能拿到这个 client。
    <QueryClientProvider client={queryClient}>
      <StatusBar style="dark" />
      <NotesScreen />
    </QueryClientProvider>
  );
}
