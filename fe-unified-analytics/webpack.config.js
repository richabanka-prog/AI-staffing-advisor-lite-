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
    speed_and_impact_widget: './src/widgets/CareerSite/SpendAndImpactWidget/looker.js',
    traffic_and_reach_widget: './src/widgets/CareerSite/TrafficAndReachWidget/looker.js',
    breakup_chart_widget: './src/widgets/common/BreakupChartWidget/looker.js',
    column_chart_widget: './src/widgets/common/ColumnChartWidget/looker.js',
    line_chart_with_progress_stats_widget: './src/widgets/common/LineChartWithProgressStatsWidget/looker.js',
    pie_chart_with_label_widget: './src/widgets/common/PieChartWithLabelWidget/looker.js',
    pie_chart_with_legends_widget: './src/widgets/common/PiechartWithLegendsWidget/looker.js',
    simple_table_widget: './src/widgets/common/SimpleTableWidget/looker.js',
    stat_list_with_icon_widget: './src/widgets/common/StatListWithIconWidget/looker.js',
    stat_with_column_chart_widget: './src/widgets/common/StatWithColumnChartWidget/looker.js',
    stat_with_line_chart_widget: './src/widgets/common/StatWithLineChartWidget/looker.js',
    outreach_to_apply_details_widget: './src/widgets/CRM/OutreachToApplyDetailsWidget/looker.js',
    estimated_salary_widget: './src/widgets/MarketInsights/EstimatedSalaryWidget/looker.js',
    hiring_difficulty_breakdown_widget: './src/widgets/MarketInsights/HiringDifficultyBreakdownWidget/looker.js',
    horizontal_breakup_widget: './src/widgets/common/HorizontalBreakupWidget/looker.js',
    supply_demand_widget: './src/widgets/MarketInsights/SupplyDemandWidget/looker.js',
    ethnic_diversity_widget: './src/widgets/MarketInsights/EthnicDiversityWidget/looker.js',
    talent_pool_trend_widget: './src/widgets/CRM/TalentPoolTrendWidget/looker.js',
    time_distribution_common_widget: './src/widgets/common/TimeDistributionWidget/looker.js',
    geographic_distribution_common_widget: './src/widgets/common/GeographicDistributionWidget/looker.js',
    funnel_widget: './src/widgets/common/FunnelWidget/looker.js',
    campaign_history_widget: './src/widgets/Programmatic/CampaignHistoryWidget/looker.js',
    spend_and_impact_widget: './src/widgets/CareerSite/SpendAndImpactWidget/looker.js',
    overview_common_widget: './src/widgets/common/OverviewWidget/looker.js',
    stat_list_with_chart_widget: './src/widgets/common/StatListWithChartWidget/looker.js',
    donut_chart_widget: './src/widgets/common/DonutChartWidget/looker.js',
    visitors_engagement_widget: './src/widgets/UnifiedView/VisitorsEngagementWidget/looker.js',
    sourcing_efficiency_widget: './src/widgets/UnifiedView/SourcingEfficiencyWidget/looker.js',
    click_apply_hire_widget: './src/widgets/UnifiedView/ClickApplyHireWidget/looker.js',
    current_hiring_pipeline_widget: './src/widgets/UnifiedView/CurrentHiringPipelineWidget/looker.js',
    stat_list_with_breakup_chart_widget: './src/widgets/common/StatListWithBreakupChartWidget/looker.js',
    multiple_column_chart_widget: './src/widgets/common/MultipleColumnChartWidget/looker.js',
    competitor_trend_widget: './src/widgets/CompetitorInsights/CompetitorTrend/looker.js',
    bar_chart_widget: './src/widgets/common/BarChartWidget/looker.js',
    location_wise_changes_widget: './src/widgets/CompetitorInsights/LocationWiseChangeWidget/looker.js',
    top_competitors_widget: './src/widgets/CompetitorInsights/TopCompetitors/looker.js',
    competitor_updates_widget: './src/widgets/CompetitorInsights/Updates/looker.js'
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