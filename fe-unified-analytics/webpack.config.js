var path = require('path')

const TerserPlugin = require('terser-webpack-plugin')

var webpackConfig = {
  mode: 'production',
  entry: {
    summary_widget: './src/widgets/MainSummaryWidget/mainsummary_widget_looker.js',
    spend_widget: './src/widgets/SpendTrendsWidget/spend_widget_looker.js',
    compare_widget: './src/widgets/CompareWidget/looker.js',
    hiring_funnel_widget: './src/widgets/HiringFunnelWidget/looker.js',
    performance_metrics_widget: './src/widgets/PerformanceMetricsWidget/looker.js',
    publisher_analysis_widget: './src/widgets/PublisherAnalysisWidget/looker.js',
    rational_distribution_widget: './src/widgets/RationalDistributionWidget/looker.js',
    source_wise_spend_widget: './src/widgets/SourceWiseSpendWidget/looker.js',
  },
  output: {
    filename: "[name].js",
    path: path.join(__dirname, "dist"),
    library: "[name]",
    libraryTarget: "umd"
  },
  resolve: {
    extensions: [".ts", ".js"]
  },
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin()
    ]
  },
  module: {
    rules: [
      { test: /\.js$/, loader: "babel-loader" },
      { test: /\.ts$/, loader: "ts-loader" },
      { test: /\.css$/, use: ['to-string-loader', 'css-loader'] },
      { test: /\.svg(\?v=\d+\.\d+\.\d+)?$/, use: ['svg-inline-loader'] },
      { test: /\.(woff(2)?|ttf|eot)(\?v=\d+\.\d+\.\d+)?$/, use: ['file-loader'] }
    ]
  },
  stats: {
    warningsFilter: /export.*liquidfillgauge.*was not found/
  },
  performance: {
    hints: false,
    maxEntrypointSize: 512000,
    maxAssetSize: 512000
  }
}

module.exports = webpackConfig
