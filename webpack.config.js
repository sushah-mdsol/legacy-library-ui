const path = require("path")
const HtmlWebpackPlugin = require("html-webpack-plugin")

module.exports = {
  entry: ["@babel/polyfill", "./src/index.js"],
  output: { path: path.resolve(__dirname, "dist"), filename: "[name].bundle.js", publicPath: "/" },
  devtool: "cheap-module-source-map",
  module: {
    rules: [
      { test: /\.js$/, exclude: /node_modules/, loader: "babel-loader" },
      { test: /\.css$/, use: ["style-loader", "css-loader"] }
    ]
  },
  plugins: [new HtmlWebpackPlugin({ template: "./public/index.html" })],
  devServer: {
    contentBase: path.resolve(__dirname, "public"), historyApiFallback: true, proxy: { "/api": "http://localhost:3001" } }
}
