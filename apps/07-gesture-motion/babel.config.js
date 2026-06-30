// app 05 用到 react-native-reanimated 4,需要 worklets 的 babel 插件。
// 注意:该插件必须放在 plugins 数组的最后一项。
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['react-native-worklets/plugin'],
  };
};
