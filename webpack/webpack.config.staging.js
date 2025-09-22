const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');
const TerserPlugin = require('terser-webpack-plugin');
const webpack = require('webpack');

if (process.env.BUILD === 'local') {
  require('dotenv').config();
}

module.exports = merge(common, {
  mode: 'production',
  entry: {
    app: ['./main.js'],
  },
  plugins: [
    new webpack.EnvironmentPlugin({
      APP_HOST: process.env.APP_HOST,
      APP_HTTP_PORT: process.env.APP_HTTP_PORT,
      APP_HTTPS_PORT: process.env.APP_HTTPS_PORT,
      FLAVOR: process.env.FLAVOR,
      BUILD: process.env.BUILD,
      PUBLIC_URL: process.env.PUBLIC_URL,
      CLIENT_API_PROTOCOL: process.env.CLIENT_API_PROTOCOL,
      CLIENT_API_HOST: process.env.CLIENT_API_HOST,
      CLIENT_API_PORT: process.env.CLIENT_API_PORT,
    }),
  ],
  optimization: {
    minimize: false,
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          safari10: true,
          warnings: false,
          compress: {
            comparisons: false,
            drop_console: false,
          },
          parse: {},
          mangle: true,
          output: {
            comments: false,
            ascii_only: true,
          },
        },
        parallel: true,
      }),
    ],
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/, //check for all js files
        exclude: /(node_modules)/,
        loader: 'babel-loader',
        options: {
          babelrc: false,
          presets: ['@babel/preset-env', '@babel/preset-react'],
          plugins: ['@babel/plugin-proposal-function-bind', '@babel/plugin-proposal-class-properties'],
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(png|jpe?g|gif)$/i,
        use: [
          {
            loader: 'file-loader',
          },
        ],
      },
    ],
  },
});
