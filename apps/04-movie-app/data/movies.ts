// 假数据:一组电影。练习 4 直接 import 用,不用真发请求。
// (想练真实请求的话,需求里也允许换成 https://reactnative.dev/movies.json)

export type Movie = {
  id: number;
  title: string;
  year: number;
  rating: number; // 0~10
  poster: string;
  overview: string;
};

export const MOVIES: Movie[] = [
  {
    id: 1,
    title: '盗梦空间',
    year: 2010,
    rating: 9.4,
    poster: 'https://picsum.photos/seed/inception/300/450',
    overview:
      '一名能潜入他人梦境窃取机密的盗贼,被委托完成一项相反的任务:植入一个想法。',
  },
  {
    id: 2,
    title: '星际穿越',
    year: 2014,
    rating: 9.4,
    poster: 'https://picsum.photos/seed/interstellar/300/450',
    overview: '在地球濒临枯竭之际,一组探险者穿越虫洞,为人类寻找新的家园。',
  },
  {
    id: 3,
    title: '黑客帝国',
    year: 1999,
    rating: 9.1,
    poster: 'https://picsum.photos/seed/matrix/300/450',
    overview: '一名黑客发现他所处的世界是机器构建的虚拟现实,并加入反抗组织。',
  },
  {
    id: 4,
    title: '银翼杀手2049',
    year: 2017,
    rating: 8.3,
    poster: 'https://picsum.photos/seed/blade/300/450',
    overview:
      '一名复制人警探揭开一个足以颠覆社会的秘密,并踏上寻找失踪者的旅程。',
  },
  {
    id: 5,
    title: '降临',
    year: 2016,
    rating: 7.9,
    poster: 'https://picsum.photos/seed/arrival/300/450',
    overview:
      '语言学家受命与突然降临地球的外星来客沟通,逐渐改变了对时间的理解。',
  },
];

// 列表里点某一项后,详情页用 id 把它捞回来。
export const getMovieById = (id: number) => MOVIES.find((m) => m.id === id);
