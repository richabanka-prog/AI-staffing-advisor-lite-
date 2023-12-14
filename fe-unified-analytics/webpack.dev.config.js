const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

var webpackDevConfig = {
  entry: {
    overview_widget: './src/widgets/OverviewWidget/looker.js',
    spend_prediction_widget: './src/widgets/SpendTrendsWidget/spend_widget_looker.js',
    compare_widget: './src/widgets/CompareWidget/looker.js',
    hiring_funnel_widget: './src/widgets/HiringFunnelWidget/looker.js',
    performance_metrics_widget: './src/widgets/PerformanceMetricsWidget/looker.js',
    publisher_analysis_widget: './src/widgets/PublisherAnalysisWidget/looker.js',
    rational_distribution_widget: './src/widgets/RationalDistributionWidget/looker.js',
    source_wise_spend_widget: './src/widgets/SourceWiseSpendWidget/looker.js',
    trend_analysis_widget: './src/widgets/TrendsAnalysisWidget/looker.js',
    time_distribution_widget: './src/widgets/TimeDistributionWidget/looker.js',
    geographic_distribution_widget: './src/widgets/GeographicDistributionWidget/looker.js',
    table_widget: './src/widgets/TableWidget/looker.js',
    filter_widget: './src/widgets/FilterWidget/looker.js',
    sample_google_chart_widget: './src/components/SampleGoogleChart/looker.js',
    tab_filter_widget: './src/widgets/TabFilterWidget/looker.js',
    reports_table_widget: './src/widgets/ReportsTableWidget/looker.js',
    job_compensation_widget: './src/widgets/JobCompensationWidget/looker.js'
  },
  output: {
    filename: "[name].js",
    path: path.join(__dirname, "dist"),
    library: "[name]",
    libraryTarget: "umd"
  },
  devServer: {
    // inline: true,
    port: 8001
  },
  module: {
    rules: [
      { test: /\.js$/, loader: "babel-loader" },
      { test: /\.ts$/, loader: "ts-loader" },
      { test: /\.css$/, use: ['css-loader'] },
      // { test: /\.svg(\?v=\d+\.\d+\.\d+)?$/, use: ['svg-inline-loader'] },
      // { test: /\.(woff(2)?|ttf|eot)(\?v=\d+\.\d+\.\d+)?$/, use: ['file-loader'] }
      // { test: /\.(woff|woff2|eot|ttf|otf)$/i, type: 'asset/resource' }
      { test: /\.(png|woff|woff2|eot|ttf|svg)$/, use: ['url-loader?limit=100000'] }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html'
    })
  ]
}

module.exports = webpackDevConfig