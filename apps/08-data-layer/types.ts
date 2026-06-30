/* 数据模型 —— 一条「笔记 / 记账」记录。
 * 注意:id 是 SQLite 自增主键(INTEGER),所以这里是 number,不是字符串。 */

export type Note = {
  id: number;
  title: string;
  amount: number;
  createdAt: number; // 时间戳(毫秒),用于排序
};

/** 新增时的入参:还没有 id 和 createdAt(由数据库/助手生成)。 */
export type NewNote = {
  title: string;
  amount: number;
};
