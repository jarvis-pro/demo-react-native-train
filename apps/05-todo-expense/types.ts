// 练习 5 的数据模型。这里按「记账」建模(每条 = 一笔支出);
// 想做 Todo 的话,把 amount 换成 done:boolean 即可,其余结构通用。
export type Expense = {
  id: string;
  title: string; // 项目名,如「午餐」
  amount: number; // 金额(正数)
  createdAt: number; // 时间戳,用于排序
};
