var path = require('path')

const TerserPlugin = require('terser-webpack-plugin')
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

var webpackConfig = {
  mode: 'production',
  entry: {
    overview_widget: './src/widgets/Programmatic/OverviewWidget/looker.js',
    spend_prediction_widget: './src/widgets/Programmatic/SpendPredictionWidget/looker.js',
    compare_widget: './src/widgets/Programmatic/CompareWidget/looker.js',
    hiring_funnel_widget: './src/widgets/Programmatic/HiringFunnelWidget/looker.js',
    performance_metrics_widget: './src/widgets/Programmatic/PerformanceMetricsWidget/looker.js',
    publisher_analysis_widget: './src/widgets/Programmatic/PublisherAnalysisWidget/looker.js',
    source_wise_spend_widget: './src/widgets/Programmatic/SourceWiseWidget/looker.js',
    trend_analysis_widget: './src/widgets/Programmatic/PeriodOverPeriodWidget/looker.js',
    time_distribution_widget: './src/widgets/Programmatic/TimeDistributionWidget/looker.js',
    geographic_distribution_widget: './src/widgets/Programmatic/GeographicDistributionWidget/looker.js',
    table_widget: './src/widgets/Programmatic/TableWidget/looker.js',
    filter_widget: './src/widgets/Programmatic/FilterWidget/looker.js',
    job_compensation_widget: './src/widgets/Programmatic/JobCompensationWidget/looker.js',
    job_compensation_compare_widget: './src/widgets/Programmatic/JobCompensationCompareWidget/looker.js',
    job_quality_widget: './src/widgets/Programmatic/JobQualityWidget/looker.js',
  },
  output: {
    filename: "[name].js",
    path: path.join(__dirname, "dist"),
    library: "[name]",
    libraryTarget: "umd"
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
  },
  module: {
    rules: [
      { test: /\.js$/, loader: "babel-loader" },
      { test: /\.ts$/, loader: "ts-loader" },
      { test: /\.css$/, use: ['css-loader'] },
      { test: /\.(woff)$/, use: ['url-loader?limit=100000'] }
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