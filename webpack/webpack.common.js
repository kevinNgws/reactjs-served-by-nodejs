const path = require('path');
const CURRENT_WORKING_DIR = process.cwd();

module.exports = {
  context: path.resolve(CURRENT_WORKING_DIR, 'client'),
  // Where files should be sent once they are bundled
  output: {
    path: path.resolve(CURRENT_WORKING_DIR, 'public/dist'), //  destination
    filename: 'client.bundle.js',
    publicPath: '/dist/',
  },
  devServer: {
    //For routes
    historyApiFallback: true,
  },
  // plugins: [
  //   new webpack.HotModuleReplacementPlugin(), // enable HMR globally
  //   new webpack.NoEmitOnErrorsPlugin(), // do not emit compiled assets that include errors
  //   new Dotenv(),
  //   new webpack.EnvironmentPlugin({
  //     // FLAVOR: process.env.FLAVOR,
  //     PUBLIC_URL: process.env.PUBLIC_URL,
  //     CLIENT_API_PROTOCOL: process.env.CLIENT_API_PROTOCOL,
  //     CLIENT_API_HOST: process.env.CLIENT_API_HOST,
  //     CLIENT_API_PORT: process.env.CLIENT_API_PORT,
  //   }),
  // ],
  devtool: 'inline-source-map',
};
