const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');
const webpack = require('webpack');
const path = require('path');
const Dotenv = require('dotenv-webpack');

/*
 * so process.cwd() is used instead to determine the correct base directory
 * Read more: https://nodejs.org/api/process.html#process_process_cwd
 */
const CURRENT_WORKING_DIR = process.cwd();

module.exports = merge(common, {
  mode: 'development',
  entry: {
    app: [
      'webpack-hot-middleware/client', // bundle the client for hot reloading
      './main.js', // the entry point of app
    ],
  },
  output: {
    path: path.resolve(CURRENT_WORKING_DIR, 'public/dist'), //  destination
    filename: 'client.bundle.js',
    publicPath: '/dist/',
  },
  plugins: [
    new webpack.HotModuleReplacementPlugin(), // enable HMR globally
    new webpack.NoEmitOnErrorsPlugin(), // do not emit compiled assets that include errors
    new Dotenv(),
  ],
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/, //check for all js files
        exclude: /(node_modules)/,
        loader: 'babel-loader',
        options: {
          cacheDirectory: true,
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
