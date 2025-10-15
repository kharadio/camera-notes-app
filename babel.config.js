module.exports = function(api) {
  api.cache(true);
  const isWeb = process.env.EXPO_WEB === 'true';
  return {
    presets: ['babel-preset-expo'],
    plugins: isWeb ? [] : ['react-native-reanimated/plugin'],
  };
};