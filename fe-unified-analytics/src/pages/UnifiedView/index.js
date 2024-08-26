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

  const isLoading = !products?.length || !hierarchy;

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
        {/* <div style={{ display: "flex", flexDirection: "column", gap: "1rem", height: "70vh", overflow: "auto" }}>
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
