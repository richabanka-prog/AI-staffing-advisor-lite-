import React, { useState, useEffect, useMemo } from "react";
import { useShallow } from 'zustand/react/shallow';
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";
import { useSearchParams } from "react-router-dom";

import {
  UnifiedViewContainer,
  ContentContainer,
  EmptyContainer,
  HeaderContainer,
  FiltersContainer
} from "./styles";

import Subheader from "../../components/common/Subheader";
import Loader from "../../components/common/Loader";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import Datepicker from "../../components/common/Datepicker";
import Upgrade from "../Upgrade";

import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';
import { DATE_OPTIONS, LOOKER_FILTER_KEYS, UNIFIED_VIEW_IDENTIFIERS } from "../../constants/AppConstants";
import { formatDate } from "../../utils/dateHelpers";
import Mixpanel from "../../services/MixPanel";

import DonutChartWidget from "../../widgets/common/DonutChartWidget";
import StatWithProgressBarsWidget from "../../widgets/common/StatWithProgressBarsWidget"
import EmployerBranding from "../../widgets/UnifiedView/EmployerBranding"
import HiringGaps from "../../widgets/UnifiedView/HiringGaps"

import { SPEND_OVERVIEW_CONFIG, SPEND_OVERVIEW_DATA } from "../../configs/UnifiedView/SpendOverview";
import { AT_RISK_CONFIG, AT_RISK_DATA } from "../../configs/UnifiedView/AtRisk";
import { EMPLOYER_BRANDING_CONFIG, EMPLOYER_BRANDING_DATA } from "../../configs/UnifiedView/EmployedBranding";
import { HIRING_GAP_CONFIG, HIRING_GAP_DATA } from "../../configs/UnifiedView/HiringGaps";
import CurrentHiringPipelineWidget from "../../widgets/UnifiedView/CurrentHiringPipelineWidget";
import { CURRENT_HIRING_PIPELINE_CONFIG, CURRENT_HIRING_PIPELINE_DATA } from "../../configs/UnifiedView/CurrentHiringPipeline";
import StatListBreakupChartWidget from "../../widgets/common/StatListWithBreakupChartWidget";
import { OPEN_JOBS_OVERVIEW_CONFIG, OPEN_JOBS_OVERVIEW_DATA } from "../../configs/UnifiedView/OpenJobsOverview";
import StatListWithChartWidget from "../../widgets/common/StatListWithChartWidget";
import { HIRING_OVERVIEW_CONFIG, HIRING_OVERVIEW_DATA } from "../../configs/UnifiedView/HiringOverview";
import OverviewWidget from "../../widgets/common/OverviewWidget";
import { OVERVIEW_CONFIG, OVERVIEW_DATA } from "../../configs/UnifiedView/Overview";
import VisitorsEngagementWidget from "../../widgets/UnifiedView/VisitorsEngagementWidget";
import { VISITORS_ENGAGEMENT_CONFIG, VISITORS_ENGAGEMENT_DATA } from "../../configs/UnifiedView/VisitorsEngagement";
import ClickApplyHireWidget from "../../widgets/UnifiedView/ClickApplyHireWidget";
import { CLICK_APPLY_HIRE_CONFIG, CLICK_APPLY_HIRE_DATA } from "../../configs/UnifiedView/ClickApplyHire";
import SourcingEfficiencyWidget from "../../widgets/UnifiedView/SourcingEfficiencyWidget";
import { SOURCING_EFFICIENCY_CONFIG, SOURCING_EFFICIENCY_DATA } from "../../configs/UnifiedView/SourcingEfficiency";
import SourcingOverviewWidget from "../../widgets/UnifiedView/SourcingOverviewWidget";
import { SOURCE_BREAKDOWN_CONFIG, SOURCE_BREAKDOWN_DATA, SOURCING_OVERVIEW_CONFIG, SOURCING_OVERVIEW_DATA } from "../../configs/UnifiedView/SourceBreakdown";
import PieChartWithLegendsWidget from "../../widgets/common/PiechartWithLegendsWidget";
import { VISITORS_BY_CONFIG, VISITORS_BY_DATA } from "../../configs/CareerSite/VisitorsBy";
import { DIVERSITY_CONFIG, DIVERSITY_DATA } from "../../configs/UnifiedView/Diverity";
import { LineChartWithBreakupWidgetContainer } from "../../widgets/common/LineChartWithBreakupWidget/styles";
import LineChartWithBreakupWidget from "../../widgets/common/LineChartWithBreakupWidget";
import HorizontalBreakupWidget from "../../widgets/common/HorizontalBreakupWidget"
import { OVERALL_SCORE_CONFIG, OVERALL_SCORE_DATA } from "../../configs/CareerSite/OverallScore"
import { getFiltersForDashboard } from "./helpers";
import { getSelectedEntityName, searchHierarchyAcrossProducts } from "../../utils/searchHelpers";
import { onTrackMixPanelEvent } from "../../helpers/eventHandler";

import CompareWidget from "../../widgets/Programmatic/CompareWidget"
import SourceWiseWidget from "../../widgets/Programmatic/SourceWiseWidget"
import SpendPredictionWidget from "../../widgets/Programmatic/SpendPredictionWidget"
import PeriodOverPeriodWidget from "../../widgets/Programmatic/PeriodOverPeriodWidget"
import OverviewWidget2 from "../../widgets/Programmatic/OverviewWidget"
import HiringFunnelWidget from "../../widgets/Programmatic/HiringFunnelWidget"
import TimeDistributionWidget from "../../widgets/Programmatic/TimeDistributionWidget"
import GeographicDistributionWidget from "../../widgets/Programmatic/GeographicDistributionWidget"
import PublisherAnalysisWidget from "../../widgets/Programmatic/PublisherAnalysisWidget"
import JobQualityWidget from "../../widgets/Programmatic/JobQualityWidget"
import JobCompensationWidget from "../../widgets/Programmatic/JobCompensationWidget"
import PerformanceMetricsWidget from "../../widgets/Programmatic/PerformanceMetricsWidget"

import FunnelWidget from "../../widgets/common/FunnelWidget";
import TableWidget from "../../widgets/Programmatic/TableWidget"
import TalentPoolTrendWidget from "../../widgets/CRM/TalentPoolTrendWidget"
import ColumnChartWidget from "../../widgets/common/ColumnChartWidget"
import SpendAndImpactWidget from "../../widgets/CareerSite/SpendAndImpactWidget"
import { SPEND_AND_IMPACT_CONFIG, SPEND_AND_IMPACT_DATA } from "../../configs/CareerSite/SpendAndImpact"

const UnifiedView = ({
  localWidgetFilters,
  viewMode,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const { views, products, hierarchy } = useGlobalDataStore(
    useShallow((state) => ({
      views: state.views,
      products: state.products,
      hierarchy: state.hierarchy,
    }))
  );

  const { globalFilters, embedUrl } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      embedUrl: state.embedUrl,
    }))
  );

  const [selectedDate, setSelectedDate] = useState(null);
  const [isDbLoading, toggleDbLoading] = useState(false)

  const combinedFilters = useMemo(() => {
    const combined = {
      ...getFiltersForDashboard(localWidgetFilters),
    }
    return combined
  }, [localWidgetFilters])

  const onDateChange = (date, option) => {
    console.log("in date change", date);
    let toEndDate = date;
    if (option.key === "this week" || option.key === "this month") {
      const start =
        option.key === "this week"
          ? startOfWeek(new Date(), { weekStartsOn: 1 })
          : startOfMonth(new Date());
      const end =
        option.key === "this week"
          ? endOfWeek(new Date(), { weekStartsOn: 1 })
          : endOfMonth(new Date());
      toEndDate = `${formatDate(start, "start")} to ${formatDate(end, "end")}`;
    }
    if (option.key === "custom") {
      const dateOption = DATE_OPTIONS.find((item) => item.key === "this month");
      if (date === dateOption.getDateFilterString()) {
        toEndDate = dateOption.getDateFilterStringTillEnd();
      }
    }
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      Date: date,
      dateProjectedSpend: toEndDate,
    });
    onTrackMixPanelEvent(
      "Date filter selected",
      {
        "Screen name": "Programmatic Analytics",
        "Date Selected": date
      }
    );
  };

  useEffect(() => {
    if (!!globalFilters) {
      const {
        [LOOKER_FILTER_KEYS.DATE]: date,
      } = globalFilters;
      if (date) {
        const [d1, d2] = date.split(" to ");
        const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
        const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
        setSelectedDate([start, end]);
      } else {
        setSelectedDate(null);
      }
    }
  }, [globalFilters]);

  useEffect(() => {
    Mixpanel.trackEvent("Career Site Analytics Opened", {});
  }, []);

  const isLoading = !products?.length || !hierarchy || !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID];

  const isLocked = !products?.length ||
    !hierarchy ||
    !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
    !products.find(item => item.productKey === UNIFIED_VIEW_IDENTIFIERS.productKey) ||
    !hierarchy?.[UNIFIED_VIEW_IDENTIFIERS.productKey]?.find(item => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]);

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters)
    const entity = results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || ""
    return (
      <Upgrade
        entity={entity}
        {...UNIFIED_VIEW_IDENTIFIERS.unlockDetails}
      />
    )
  }

  return (
    <UnifiedViewContainer>
      <HeaderContainer>
        <Subheader
          viewMode={viewMode}
          views={views}
          entity={getSelectedEntityName(hierarchy, globalFilters, UNIFIED_VIEW_IDENTIFIERS).name}
          entityType={getSelectedEntityName(hierarchy, globalFilters, UNIFIED_VIEW_IDENTIFIERS).type}
          showWelcomeText
        />
        <FiltersContainer>
          <Datepicker
            selected={selectedDate}
            disabled={isDbLoading}
            onChange={onDateChange}
            className="Datepicker__mobile"
          />
        </FiltersContainer>
      </HeaderContainer>
      <ContentContainer>
        {/* <div style={{ display: "flex", flexDirection: "column", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <OverviewWidget2
              data={[]}
              config={{
                showTitle: true,
                title: "Overview"
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <SpendPredictionWidget
              data={[]}
              config={{
                showTitle: true,
                title: "Spend prediction"
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <HiringFunnelWidget
              data={[]}
              config={{
                showTitle: true,
                title: "Hiring funnel"
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>

            <CompareWidget
              data={[
                {
                  "job_count_and_stats.date_value": {
                    "value": "2024-09-01"
                  },
                  "job_count_and_stats.clicks": {
                    "value": 22599,
                    "rendered": "22,599"
                  },
                  "job_count_and_stats.applies": {
                    "value": 922
                  },
                  "job_count_and_stats.hires": {
                    "value": 67
                  },
                  "job_count_and_stats.sponsored_jobs_count": {
                    "value": null,
                    "filterable_value": "NULL"
                  },
                  "job_count_and_stats.CTA": {
                    "value": 4.08,
                    "rendered": "4.08%"
                  },
                  "job_count_and_stats.spend": {
                    "value": 24274.525610800003,
                    "rendered": "24,274.525610800003"
                  },
                  "job_count_and_stats.currency": {
                    "value": "$"
                  },
                  "job_count_and_stats.total_jobs_count": {
                    "value": null,
                    "filterable_value": "NULL"
                  },
                  "job_count_and_stats.CPA": {
                    "value": 26.33
                  },
                  "job_count_and_stats.cpa_target": {
                    "value": null,
                    "filterable_value": "NULL"
                  }
                },
                {
                  "job_count_and_stats.date_value": {
                    "value": "2024-09-08"
                  },
                  "job_count_and_stats.clicks": {
                    "value": 22287,
                    "rendered": "22,287"
                  },
                  "job_count_and_stats.applies": {
                    "value": 892
                  },
                  "job_count_and_stats.hires": {
                    "value": 54
                  },
                  "job_count_and_stats.sponsored_jobs_count": {
                    "value": null,
                    "filterable_value": "NULL"
                  },
                  "job_count_and_stats.CTA": {
                    "value": 4,
                    "rendered": "4.00%",
                    "filterable_value": "4.0"
                  },
                  "job_count_and_stats.spend": {
                    "value": 23978.785105000003,
                    "rendered": "23,978.785105000003"
                  },
                  "job_count_and_stats.currency": {
                    "value": "$"
                  },
                  "job_count_and_stats.total_jobs_count": {
                    "value": null,
                    "filterable_value": "NULL"
                  },
                  "job_count_and_stats.CPA": {
                    "value": 26.88
                  },
                  "job_count_and_stats.cpa_target": {
                    "value": null,
                    "filterable_value": "NULL"
                  }
                },
                {
                  "job_count_and_stats.date_value": {
                    "value": "2024-09-15"
                  },
                  "job_count_and_stats.clicks": {
                    "value": 23136,
                    "rendered": "23,136"
                  },
                  "job_count_and_stats.applies": {
                    "value": 937
                  },
                  "job_count_and_stats.hires": {
                    "value": 70
                  },
                  "job_count_and_stats.sponsored_jobs_count": {
                    "value": null,
                    "filterable_value": "NULL"
                  },
                  "job_count_and_stats.CTA": {
                    "value": 4.05,
                    "rendered": "4.05%"
                  },
                  "job_count_and_stats.spend": {
                    "value": 24859.538107400003,
                    "rendered": "24,859.538107400003"
                  },
                  "job_count_and_stats.currency": {
                    "value": "$"
                  },
                  "job_count_and_stats.total_jobs_count": {
                    "value": null,
                    "filterable_value": "NULL"
                  },
                  "job_count_and_stats.CPA": {
                    "value": 26.53
                  },
                  "job_count_and_stats.cpa_target": {
                    "value": null,
                    "filterable_value": "NULL"
                  }
                },
                {
                  "job_count_and_stats.date_value": {
                    "value": "2024-09-22"
                  },
                  "job_count_and_stats.clicks": {
                    "value": 23101,
                    "rendered": "23,101"
                  },
                  "job_count_and_stats.applies": {
                    "value": 932
                  },
                  "job_count_and_stats.hires": {
                    "value": 62
                  },
                  "job_count_and_stats.sponsored_jobs_count": {
                    "value": 2,
                    "rendered": "2"
                  },
                  "job_count_and_stats.CTA": {
                    "value": 4.03,
                    "rendered": "4.03%"
                  },
                  "job_count_and_stats.spend": {
                    "value": 24831.076641400003,
                    "rendered": "24,831.076641400003"
                  },
                  "job_count_and_stats.currency": {
                    "value": "$"
                  },
                  "job_count_and_stats.total_jobs_count": {
                    "value": 11,
                    "rendered": "11"
                  },
                  "job_count_and_stats.CPA": {
                    "value": 26.64
                  },
                  "job_count_and_stats.cpa_target": {
                    "value": 0,
                    "rendered": "0.00",
                    "filterable_value": "0.0"
                  }
                },
                {
                  "job_count_and_stats.date_value": {
                    "value": "2024-09-29"
                  },
                  "job_count_and_stats.clicks": {
                    "value": 5752,
                    "rendered": "5,752"
                  },
                  "job_count_and_stats.applies": {
                    "value": 237
                  },
                  "job_count_and_stats.hires": {
                    "value": 10
                  },
                  "job_count_and_stats.sponsored_jobs_count": {
                    "value": 39,
                    "rendered": "39"
                  },
                  "job_count_and_stats.CTA": {
                    "value": 4.12,
                    "rendered": "4.12%"
                  },
                  "job_count_and_stats.spend": {
                    "value": 6199.166035400001,
                    "rendered": "6,199.166035400001"
                  },
                  "job_count_and_stats.currency": {
                    "value": "$"
                  },
                  "job_count_and_stats.total_jobs_count": {
                    "value": 105,
                    "rendered": "105"
                  },
                  "job_count_and_stats.CPA": {
                    "value": 26.16
                  },
                  "job_count_and_stats.cpa_target": {
                    "value": 0,
                    "rendered": "0.00",
                    "filterable_value": "0.0"
                  }
                }
              ]}
              config={{
                "options": [
                  {
                    "keys": [
                      "job_count_and_stats.spend",
                      "job_count_and_stats.sponsored_jobs_count"
                    ],
                    "display": "Spend vs Sponsored Job count"
                  },
                  {
                    "keys": [
                      "job_count_and_stats.applies",
                      "job_count_and_stats.sponsored_jobs_count"
                    ],
                    "display": "Applies vs Sponsored Job count"
                  },
                  {
                    "keys": [
                      "job_count_and_stats.clicks",
                      "job_count_and_stats.sponsored_jobs_count"
                    ],
                    "display": "Clicks vs Sponsored Job count"
                  },
                  {
                    "keys": [
                      "job_count_and_stats.spend",
                      "job_count_and_stats.CTA"
                    ],
                    "display": "Spend vs CTA"
                  },
                  {
                    "keys": [
                      "job_count_and_stats.applies",
                      "job_count_and_stats.CTA"
                    ],
                    "display": "Applies vs CTA"
                  },
                  {
                    "keys": [
                      "job_count_and_stats.sponsored_jobs_count",
                      "job_count_and_stats.total_jobs_count"
                    ],
                    "display": "Sponsored Job count vs Total Job count"
                  },
                  {
                    "keys": [
                      "job_count_and_stats.CPA",
                      "job_count_and_stats.cpa_target"
                    ],
                    "display": "CPA vs Target CPA"
                  }
                ],
                "filterTargets": [
                  {
                    "name": "timeFilter",
                    "target": "job_count_and_stats.date_period",
                    "value": "value"
                  },
                  {
                    "name": "weekStartDay",
                    "target": "job_count_and_stats.week_start_day_param",
                    "value": "value"
                  }
                ],
                "showTitle": true,
                "title": "Compare",
                "optionSelection": true,
                "plotRatio": true,
                "legends": false,
                "viewMore": true,
                "viewMoreDbKey": "comparisonAnalysis",
                "xAxisKey": "job_count_and_stats.date_value",
                "xAxisKeyType": "date",
                "multiColor": false,
                "timeFilter": true,
                "timeFilterUpdateKey": "job_count_and_stats.date_period",
              }}
              triggerFilters={{
                "timeFilter": "Weekly",
                weekStartDay: "0"
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>

            <TimeDistributionWidget
              data={[]}
              config={{
                showTitle: true,
                title: "Time distribution"
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>

            <GeographicDistributionWidget
              data={[]}
              config={{
                showTitle: true,
                title: "Geographic distribution"
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <SourceWiseWidget
              data={[
                {
                  "entity_performance.source_wise_date_value": {
                    "value": "2024-09-01"
                  },
                  "entity_performance.cumulative_clicks": {
                    "Joveo": {
                      "value": 22599,
                      "rendered": "22,599"
                    },
                    "Non joveo": {
                      "value": 55419,
                      "rendered": "55,419"
                    }
                  },
                  "entity_performance.cumulative_applies": {
                    "Joveo": {
                      "value": 922
                    },
                    "Non joveo": {
                      "value": 2476,
                      "rendered": "2,476"
                    }
                  },
                  "entity_performance.cumulative_hires": {
                    "Joveo": {
                      "value": 67
                    },
                    "Non joveo": {
                      "value": 0
                    }
                  }
                },
                {
                  "entity_performance.source_wise_date_value": {
                    "value": "2024-09-08"
                  },
                  "entity_performance.cumulative_clicks": {
                    "Joveo": {
                      "value": 44886,
                      "rendered": "44,886"
                    },
                    "Non joveo": {
                      "value": 110778,
                      "rendered": "110,778"
                    }
                  },
                  "entity_performance.cumulative_applies": {
                    "Joveo": {
                      "value": 1814,
                      "rendered": "1,814"
                    },
                    "Non joveo": {
                      "value": 4917,
                      "rendered": "4,917"
                    }
                  },
                  "entity_performance.cumulative_hires": {
                    "Joveo": {
                      "value": 121
                    },
                    "Non joveo": {
                      "value": 0
                    }
                  }
                },
                {
                  "entity_performance.source_wise_date_value": {
                    "value": "2024-09-15"
                  },
                  "entity_performance.cumulative_clicks": {
                    "Joveo": {
                      "value": 68022,
                      "rendered": "68,022"
                    },
                    "Non joveo": {
                      "value": 166127,
                      "rendered": "166,127"
                    }
                  },
                  "entity_performance.cumulative_applies": {
                    "Joveo": {
                      "value": 2751,
                      "rendered": "2,751"
                    },
                    "Non joveo": {
                      "value": 7452,
                      "rendered": "7,452"
                    }
                  },
                  "entity_performance.cumulative_hires": {
                    "Joveo": {
                      "value": 191
                    },
                    "Non joveo": {
                      "value": 0
                    }
                  }
                },
                {
                  "entity_performance.source_wise_date_value": {
                    "value": "2024-09-22"
                  },
                  "entity_performance.cumulative_clicks": {
                    "Joveo": {
                      "value": 91123,
                      "rendered": "91,123"
                    },
                    "Non joveo": {
                      "value": 221541,
                      "rendered": "221,541"
                    }
                  },
                  "entity_performance.cumulative_applies": {
                    "Joveo": {
                      "value": 3683,
                      "rendered": "3,683"
                    },
                    "Non joveo": {
                      "value": 9933,
                      "rendered": "9,933"
                    }
                  },
                  "entity_performance.cumulative_hires": {
                    "Joveo": {
                      "value": 253
                    },
                    "Non joveo": {
                      "value": 0
                    }
                  }
                },
                {
                  "entity_performance.source_wise_date_value": {
                    "value": "2024-09-29"
                  },
                  "entity_performance.cumulative_clicks": {
                    "Joveo": {
                      "value": 96875,
                      "rendered": "96,875"
                    },
                    "Non joveo": {
                      "value": 235625,
                      "rendered": "235,625"
                    }
                  },
                  "entity_performance.cumulative_applies": {
                    "Joveo": {
                      "value": 3920,
                      "rendered": "3,920"
                    },
                    "Non joveo": {
                      "value": 10580,
                      "rendered": "10,580"
                    }
                  },
                  "entity_performance.cumulative_hires": {
                    "Joveo": {
                      "value": 263
                    },
                    "Non joveo": {
                      "value": 0
                    }
                  }
                }
              ]}
              config={{
                "showTitle": true,
                "title": "Source-wise distribution on cumulative",
                "optionSelection": true,
                "viewMore": true,
                "dateKey": "entity_performance.source_wise_date_value",
                "timeFilter": true,
                "timeFilterUpdateKey": "entity_performance.source_wise_date_period",
                "options": [
                  {
                    "targetKey": "entity_performance.cumulative_clicks",
                    "valueKey": "value",
                    "display": "Clicks"
                  },
                  {
                    "targetKey": "entity_performance.cumulative_applies",
                    "valueKey": "value",
                    "display": "Applies"
                  },
                  {
                    "targetKey": "entity_performance.cumulative_hires",
                    "valueKey": "value",
                    "display": "Hires"
                  }
                ],
                "filterTargets": [
                  {
                    "name": "timeFilter",
                    "target": "entity_performance.source_wise_date_period",
                    "value": "value"
                  },
                  {
                    "name": "weekStartDay",
                    "target": "entity_performance.week_start_day_param",
                    "value": "value"
                  }
                ]
              }}
              triggerFilters={{
                "timeFilter": "Weekly",
                "weekStartDay": "0"
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <PublisherAnalysisWidget
              data={[]}
              config={{
                showTitle: true,
                title: "Publisher analysis"
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <PeriodOverPeriodWidget
              data={[
                {
                  "entity_performance.period_over_period_prev_current": {
                    "value": "Current"
                  },
                  "entity_performance.period_over_period_date_value": {
                    "value": "2024-09-01"
                  },
                  "entity_performance.modified_date": {
                    "value": "2024-09-01"
                  },
                  "entity_performance.applies": {
                    "value": 922
                  },
                  "entity_performance.clicks": {
                    "value": 22599,
                    "rendered": "22,599"
                  },
                  "entity_performance.hires": {
                    "value": 67
                  },
                  "entity_performance.CTA": {
                    "value": 0.04,
                    "rendered": "4.00%"
                  },
                  "entity_performance.currency": {
                    "value": "$"
                  },
                  "entity_performance.CPC": {
                    "value": 1.07
                  },
                  "entity_performance.CPA": {
                    "value": 26.33
                  },
                  "entity_performance.spend_converted": {
                    "value": 24274.53,
                    "rendered": "24,274.53"
                  }
                },
                {
                  "entity_performance.period_over_period_prev_current": {
                    "value": "Current"
                  },
                  "entity_performance.period_over_period_date_value": {
                    "value": "2024-09-08"
                  },
                  "entity_performance.modified_date": {
                    "value": "2024-09-08"
                  },
                  "entity_performance.applies": {
                    "value": 892
                  },
                  "entity_performance.clicks": {
                    "value": 22287,
                    "rendered": "22,287"
                  },
                  "entity_performance.hires": {
                    "value": 54
                  },
                  "entity_performance.CTA": {
                    "value": 0.04,
                    "rendered": "4.00%"
                  },
                  "entity_performance.currency": {
                    "value": "$"
                  },
                  "entity_performance.CPC": {
                    "value": 1.08
                  },
                  "entity_performance.CPA": {
                    "value": 26.88
                  },
                  "entity_performance.spend_converted": {
                    "value": 23978.79,
                    "rendered": "23,978.79"
                  }
                },
                {
                  "entity_performance.period_over_period_prev_current": {
                    "value": "Current"
                  },
                  "entity_performance.period_over_period_date_value": {
                    "value": "2024-09-15"
                  },
                  "entity_performance.modified_date": {
                    "value": "2024-09-15"
                  },
                  "entity_performance.applies": {
                    "value": 937
                  },
                  "entity_performance.clicks": {
                    "value": 23136,
                    "rendered": "23,136"
                  },
                  "entity_performance.hires": {
                    "value": 70
                  },
                  "entity_performance.CTA": {
                    "value": 0.04,
                    "rendered": "4.00%"
                  },
                  "entity_performance.currency": {
                    "value": "$"
                  },
                  "entity_performance.CPC": {
                    "value": 1.07
                  },
                  "entity_performance.CPA": {
                    "value": 26.53
                  },
                  "entity_performance.spend_converted": {
                    "value": 24859.54,
                    "rendered": "24,859.54"
                  }
                },
                {
                  "entity_performance.period_over_period_prev_current": {
                    "value": "Current"
                  },
                  "entity_performance.period_over_period_date_value": {
                    "value": "2024-09-22"
                  },
                  "entity_performance.modified_date": {
                    "value": "2024-09-22"
                  },
                  "entity_performance.applies": {
                    "value": 932
                  },
                  "entity_performance.clicks": {
                    "value": 23101,
                    "rendered": "23,101"
                  },
                  "entity_performance.hires": {
                    "value": 62
                  },
                  "entity_performance.CTA": {
                    "value": 0.04,
                    "rendered": "4.00%"
                  },
                  "entity_performance.currency": {
                    "value": "$"
                  },
                  "entity_performance.CPC": {
                    "value": 1.07
                  },
                  "entity_performance.CPA": {
                    "value": 26.64
                  },
                  "entity_performance.spend_converted": {
                    "value": 24831.08,
                    "rendered": "24,831.08"
                  }
                },
                {
                  "entity_performance.period_over_period_prev_current": {
                    "value": "Current"
                  },
                  "entity_performance.period_over_period_date_value": {
                    "value": "2024-09-29"
                  },
                  "entity_performance.modified_date": {
                    "value": "2024-09-29"
                  },
                  "entity_performance.applies": {
                    "value": 237
                  },
                  "entity_performance.clicks": {
                    "value": 5752,
                    "rendered": "5,752"
                  },
                  "entity_performance.hires": {
                    "value": 10
                  },
                  "entity_performance.CTA": {
                    "value": 0.04,
                    "rendered": "4.00%"
                  },
                  "entity_performance.currency": {
                    "value": "$"
                  },
                  "entity_performance.CPC": {
                    "value": 1.08
                  },
                  "entity_performance.CPA": {
                    "value": 26.16
                  },
                  "entity_performance.spend_converted": {
                    "value": 6199.17,
                    "rendered": "6,199.17"
                  }
                }
              ]}
              config={{
                "periodSelection": true,
                "showTitle": true,
                "title": "Period over period comparison on",
                "optionSelection": true,
                "dateTargetKey": "entity_performance.period_over_period_date_value",
                "dateValueKey": "value",
                "periodTargetKey": "entity_performance.period_over_period_prev_current",
                "periodValueKey": "value",
                "modifiedDateTargetKey": "entity_performance.modified_date",
                "modifiedDateValueKey": "value",
                "periodUpdateFilter": "entity_performance.period_selection",
                "timeFilter": true,
                "timeFilterTargetKey": "entity_performance.period_over_period_date_period",
                "timeFilterUpdateKey": "entity_performance.period_over_period_date_period",
                "timeFilterValueKey": "value",
                "options": {
                  "metrics": [
                    {
                      "key": "entity_performance.spend_converted",
                      "display": "Spend"
                    },
                    {
                      "key": "entity_performance.clicks",
                      "display": "Clicks"
                    },
                    {
                      "key": "entity_performance.applies",
                      "display": "Applies"
                    },
                    {
                      "key": "entity_performance.hires",
                      "display": "Hires"
                    },
                    {
                      "key": "entity_performance.CTA",
                      "display": "CTA"
                    },
                    {
                      "key": "entity_performance.CPC",
                      "display": "CPC"
                    },
                    {
                      "key": "entity_performance.CPA",
                      "display": "CPA"
                    }
                  ],
                  "period": [
                    {
                      "display": "Preceding period (Match day of week)",
                      "value": "ppmdw"
                    },
                    {
                      "display": "Same period last year (Match day of week)",
                      "value": "spmdw"
                    },
                    {
                      "display": "Preceding period",
                      "value": "pp"
                    },
                    {
                      "display": "Same period last year",
                      "value": "sp"
                    }
                  ]
                },
                "filterTargets": [
                  {
                    "name": "date",
                    "target": "entity_performance.period_over_period_filter",
                    "value": "value"
                  },
                  {
                    "name": "period",
                    "target": "entity_performance.period_selection",
                    "value": "value"
                  },
                  {
                    "name": "weekStartDay",
                    "target": "entity_performance.week_start_day_param",
                    "value": "value"
                  }
                ]
              }}
              filters={{
                "date": "2024-09-01 00:00:00 to 2024-09-30 23:59:59",
                "period": "pp",
                // "weekStartDay": "0"
              }}
              triggerFilters={{
                "timeFilter": "Weekly"
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <div style={{ flex: 1 }}>
              <JobQualityWidget
                data={[]}
                config={{
                  showTitle: true,
                  title: "Job quality"
                }}
              />
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <div style={{ flex: 1 }}>
              <JobCompensationWidget
                data={[]}
                config={{
                  showTitle: true,
                  title: "Job compensation"
                }}
              />
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <div style={{ flex: 1 }}>
              <PerformanceMetricsWidget
                data={[]}
                config={{
                  showTitle: true,
                  title: "Performance metrics"
                }}
              />
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <div style={{ flex: 1 }}>
              <SpendAndImpactWidget
                data={[]}
                config={SPEND_AND_IMPACT_CONFIG}
                filters={{
                  "campaign": "",
                  "campaigns": "[{\"career_site_events.utm_campaign\":\"google_jobs_apply\"},{\"career_site_events.utm_campaign\":null}]"
                }}
              />
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <div style={{ flex: 1 }}>
              <OverviewWidget
                data={OVERVIEW_DATA}
                config={OVERVIEW_CONFIG}
              />
            </div>
            <div style={{ flex: 1 }}>
              <StatListBreakupChartWidget
                data={OPEN_JOBS_OVERVIEW_DATA}
                config={OPEN_JOBS_OVERVIEW_CONFIG}
              />
            </div>
            <div style={{ flex: 1 }}>
              <StatListWithChartWidget
                data={HIRING_OVERVIEW_DATA}
                config={HIRING_OVERVIEW_CONFIG}
              />
            </div>
            <div style={{ flex: 1 }}>
              <DonutChartWidget
                data={SPEND_OVERVIEW_DATA}
                config={SPEND_OVERVIEW_CONFIG}
              />
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "60vh" }}>
            <div style={{ flex: 1 }}>
              <VisitorsEngagementWidget
                data={VISITORS_ENGAGEMENT_DATA}
                config={VISITORS_ENGAGEMENT_CONFIG}
              />
            </div>
            <div style={{ flex: 1 }}>
              <PieChartWithLegendsWidget
                data={SOURCE_BREAKDOWN_DATA}
                config={SOURCE_BREAKDOWN_CONFIG}
              />
            </div>
            <div style={{ flex: 1 }}>
              <SourcingEfficiencyWidget
                data={SOURCING_EFFICIENCY_DATA}
                config={SOURCING_EFFICIENCY_CONFIG}
              />
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "40vh" }}>
            <div style={{ flex: 4 }}>
              <ClickApplyHireWidget
                data={CLICK_APPLY_HIRE_DATA}
                config={CLICK_APPLY_HIRE_CONFIG}
              />
            </div>
            <div style={{ flex: 2 }}>
              <PieChartWithLegendsWidget
                data={DIVERSITY_DATA}
                config={DIVERSITY_CONFIG}
                filters={{
                  diversity: "Ethnicity"
                }}
                onTriggerLocalFilter={(opt) => {
                  console.log({ opt })
                }}
              />
            </div>
          </div>
          <div style={{ height: "40vh", display: "flex" }}>
            <div style={{ flex: 1 }}>
              <CurrentHiringPipelineWidget
                data={CURRENT_HIRING_PIPELINE_DATA}
                config={CURRENT_HIRING_PIPELINE_CONFIG}
              />
            </div>
          </div>
        </div> */}
        {
          (!!embedUrl && !isLoading && !isLocked) && (
            <EmbeddedDashboard
              embedURL={embedUrl}
              lookerFilter={globalFilters}
              localWidgetFilters={combinedFilters}
              onDbLoad={toggleDbLoading}
            />
          )
        }
        {
          isLoading && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
    </UnifiedViewContainer>
  );
};

export default UnifiedView;
