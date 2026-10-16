const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const webpack = require("webpack");

module.exports = options => {
  return {
    entry: './index.jsx',
    output: {
      filename: 'bundle.js',
      publicPath: "auto",
      uniqueName: "mfe4"
    },
    resolve: {
      extensions: ['.js', '.jsx']
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: [
            {
              loader: 'babel-loader',
              options: {
                cacheDirectory: true,
                presets: ['@babel/react', '@babel/env']
              }
            },
          ],
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
      ],
    },
    plugins: [
      new ModuleFederationPlugin({
          name: "react",
          library: { type: "var", name: "react" },
          filename: "remoteEntry.js",
          exposes: {
              './web-components': './app.jsx',
          },        
          shared: ["react", "react-dom"]
        }),
        new CopyWebpackPlugin({
          patterns: [
            {
              from: './*.html'
            }
          ]
        }),
        new webpack.DefinePlugin({
          'process.env.BASE_PATH': JSON.stringify(process.env.BASE_PATH || '/apps/react-mf')
        })
    ],
    devServer: {
      port: 4204,
      host: '0.0.0.0',
      historyApiFallback: true,
      headers: { 'Access-Control-Allow-Origin': '*' },
    }
  }
}
