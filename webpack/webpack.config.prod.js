const TerserPlugin = require('terser-webpack-plugin');
const { merge } = require('webpack-merge');
const WorkboxPlugin = require('workbox-webpack-plugin');
const webpack = require('webpack');

const common = require('./webpack.common.js');

if (process.env.BUILD === 'local') {
  require('dotenv').config();
}

module.exports = merge(common, {
  mode: 'production',
  entry: {
    app: ['./main.js'],
  },
  plugins: [
    new webpack.NoEmitOnErrorsPlugin(), // do not emit compiled assets that include errors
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
  optimization: {
    minimize: false,
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          safari10: true,
          warnings: false,
          compress: {
            comparisons: false,
            drop_console: true,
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

      // (compiler) => {
      //   return () => {
      //     return {
      //       terserOptions: {
      //         safari10: true,
      //         warnings: false,
      //         compress: {
      //           comparisons: false,
      //           drop_console: true,
      //         },
      //         parse: {},
      //         mangle: true,
      //         output: {
      //           comments: false,
      //           ascii_only: true,
      //         },
      //       },
      //     };
      //   };
      // },
    ],
  },
  plugins: [
    new WorkboxPlugin.GenerateSW({
      // these options encourage the ServiceWorkers to get in there fast
      // and not allow any straggling "old" SWs to hang around
      clientsClaim: true,
      skipWaiting: true,
    }),
  ],
});
