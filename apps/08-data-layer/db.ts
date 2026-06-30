/* expo-sqlite 助手 —— 这部分已给你写好,当作「expo-sqlite 怎么用」的范例读
 * (类似练习 5 里的 storage.ts,只是从 AsyncStorage 升级到了关系型数据库)。
 *
 * 核心 API 就四个:
 *   openDatabaseAsync —— 打开/创建数据库(一个文件,存在 app 私有目录)
 *   execAsync         —— 执行无返回值的 SQL(建表这类 DDL)
 *   runAsync          —— 增删改(INSERT / UPDATE / DELETE),用 ? 占位传参防注入
 *   getAllAsync       —— 查询,返回行对象数组(用泛型标注每行类型)
 *
 * 你在 screens 里不直接写 SQL,而是调下面这些函数;它们会被 TanStack Query 的
 * queryFn / mutationFn 包起来(见 App.tsx 的 TODO 与 docs/14)。 */

import * as SQLite from 'expo-sqlite';

import type { Note } from './types';

// 数据库连接是「开一次、整个 app 复用」。这里用一个惰性单例:
// 第一次调用时打开并建表,之后复用同一个连接。
let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

/** 获取(必要时初始化)数据库连接。 */
function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync('notes.db');
      // execAsync 可一次执行多条语句,适合建表。
      // IF NOT EXISTS:重复打开 app 不会报错。
      await db.execAsync(`
        PRAGMA journal_mode = WAL;
        CREATE TABLE IF NOT EXISTS notes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          amount REAL NOT NULL,
          created_at INTEGER NOT NULL
        );
      `);
      return db;
    })();
  }
  return dbPromise;
}

// SQLite 里列名习惯用下划线(created_at),这里转成驼峰(createdAt)给 JS 用。
type NoteRow = {
  id: number;
  title: string;
  amount: number;
  created_at: number;
};

function rowToNote(row: NoteRow): Note {
  return {
    id: row.id,
    title: row.title,
    amount: row.amount,
    createdAt: row.created_at,
  };
}

/** 查询全部记录,按时间倒序。对应 useQuery 的 queryFn。 */
export async function listNotes(): Promise<Note[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<NoteRow>(
    'SELECT * FROM notes ORDER BY created_at DESC',
  );
  return rows.map(rowToNote);
}

/** 新增一条,返回新行 id。对应 useMutation 的 mutationFn。 */
export async function createNote(
  title: string,
  amount: number,
): Promise<number> {
  const db = await getDb();
  const result = await db.runAsync(
    'INSERT INTO notes (title, amount, created_at) VALUES (?, ?, ?)',
    [title, amount, Date.now()], // ⚠️ 用 ? 占位,别字符串拼接(防 SQL 注入)
  );
  return result.lastInsertRowId;
}

/** 按 id 删除一条,返回受影响行数。对应 useMutation 的 mutationFn。 */
export async function deleteNote(id: number): Promise<number> {
  const db = await getDb();
  const result = await db.runAsync('DELETE FROM notes WHERE id = ?', [id]);
  return result.changes;
}

/** 合计金额(演示聚合查询 + getFirstAsync 取单行)。 */
export async function sumAmount(): Promise<number> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ total: number | null }>(
    'SELECT SUM(amount) AS total FROM notes',
  );
  return row?.total ?? 0;
}
