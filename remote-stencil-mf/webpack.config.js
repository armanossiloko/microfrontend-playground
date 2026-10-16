const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  entry: './src/bootstrap.js',
  output: {
    filename: 'bundle.js',
    publicPath: 'auto',
    uniqueName: 'remote-stencil-mf',
    clean: true,
  },
  resolve: {
    extensions: ['.js'],
  },
  module: {
    rules: [
      { test: /\.css$/, use: ['style-loader', 'css-loader'] },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'stencil',
      library: { type: 'var', name: 'stencil' },
      filename: 'remoteEntry.js',
      exposes: {
        './web-components': './src/bootstrap.js',
      },
    }),
    new HtmlWebpackPlugin({ template: './index.html' }),
  ],
  devServer: {
    port: 4211,
    host: '0.0.0.0',
    historyApiFallback: true,
    headers: { 'Access-Control-Allow-Origin': '*' },
    static: [
      { directory: path.join(__dirname, 'dist') },
      { directory: path.join(__dirname, 'www') },
    ],
  },
};
