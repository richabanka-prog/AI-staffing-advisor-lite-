var path = require('path')

const TerserPlugin = require('terser-webpack-plugin')
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

var webpackConfig = {
  mode: 'production',
  entry: {
    overview_widget: './src/widgets/OverviewWidget/looker.js',
    // spend_prediction_widget: './src/widgets/SpendTrendsWidget/spend_widget_looker.js',
    // compare_widget: './src/widgets/CompareWidget/looker.js',
    // hiring_funnel_widget: './src/widgets/HiringFunnelWidget/looker.js',
    // performance_metrics_widget: './src/widgets/PerformanceMetricsWidget/looker.js',
    // publisher_analysis_widget: './src/widgets/PublisherAnalysisWidget/looker.js',
    // source_wise_spend_widget: './src/widgets/SourceWiseSpendWidget/looker.js',
    // trend_analysis_widget: './src/widgets/TrendsAnalysisWidget/looker.js',
    // time_distribution_widget: './src/widgets/TimeDistributionWidget/looker.js',
    // geographic_distribution_widget: './src/widgets/GeographicDistributionWidget/looker.js',
    // table_widget: './src/widgets/TableWidget/looker.js',
    // filter_widget: './src/widgets/FilterWidget/looker.js',
    // tab_filter_widget: './src/widgets/TabFilterWidget/looker.js',
    // reports_table_widget: './src/widgets/ReportsTableWidget/looker.js'
  },
  output: {
    filename: "[name].js",
    path: path.join(__dirname, "dist"),
    // library: "[name]",
    // libraryTarget: "umd"
    library: {
      // name: 'discover',
      type: 'commonjs',
    },
    // libraryTarget: 'module',
    // module: true,
  },
  experiments: {
    // asset: true,
    // outputModule: true,
  },
  plugins: [
    // new BundleAnalyzerPlugin()
  ],
  resolve: {
    extensions: [".ts", ".js"]
  },
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin()
    ],
    // usedExports: true
  },
  module: {
    rules: [
      { test: /\.js$/, loader: "babel-loader" },
      { test: /\.ts$/, loader: "ts-loader" },
      { test: /\.css$/, use: ['css-loader'] },
      // { test: /\.svg(\?v=\d+\.\d+\.\d+)?$/, use: ['svg-inline-loader'] },
      // { test: /\.(woff(2)?|ttf|eot)(\?v=\d+\.\d+\.\d+)?$/, use: ['file-loader'] }
      // { test: /\.(woff|woff2|eot|ttf|otf)$/i, type: 'asset/resource' }
      { test: /\.(png|svg)$/, use: ['url-loader?limit=100000'] }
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
