const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    publicPath: 'auto',
    uniqueName: 'remote-vanilla-mf',
    clean: true,
  },
  resolve: {
    extensions: ['.js'],
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: { presets: ['@babel/preset-env'] },
        },
      },
      { test: /\.css$/, use: ['style-loader', 'css-loader'] },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'vanilla',
      library: { type: 'var', name: 'vanilla' },
      filename: 'remoteEntry.js',
      exposes: {
        './web-components': './src/bootstrap.js',
      },
    }),
    new HtmlWebpackPlugin({ template: './index.html' }),
  ],
  devServer: {
    port: 4209,
    host: '0.0.0.0',
    historyApiFallback: true,
    headers: { 'Access-Control-Allow-Origin': '*' },
    static: { directory: path.join(__dirname, 'dist') },
  },
};
