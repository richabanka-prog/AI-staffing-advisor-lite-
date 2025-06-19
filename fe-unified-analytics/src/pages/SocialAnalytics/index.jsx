import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { useSearchParams } from "react-router-dom";

import { SocialAnalyticsContainer, EmptyContainer, ContentContainer, HeaderContainer, Row, SkeletonContainer, LoadingContainer } from "./styles";

import Subheader from "../../components/common/Subheader";
import Upgrade from "../Upgrade";

import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { useFetchCampaigns, useFetchLocations } from "../../api/crm";
import {
  buildCampaignListPayload,
  buildCountryListPayload,
} from "./apiHelpers";
import { SOCIAL_ANALYTICS_IDENTIFIERS, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { buildPayload, getOrderedWidgets, parsePayloadFilters } from "./helpers";
import { getSelectedEntityName, searchHierarchyAcrossProducts, searchHierarchyData } from "../../utils/searchHelpers";
import { onTrackMixPanelEvent } from "../../helpers/eventHandler";
import OverviewWidget from "../../widgets/Programmatic/OverviewWidget";
import { overviewData, overviewConfig, costOverviewData, costOverviewConfig, campaignOverviewData, campaignOverviewConfig, compareWidgetData, compareWidgetConfig, geographicDistributionData, geographicDistributionConfig, performanceWidgetConfig } from "./dataConfig";
import StatListWithChartWidget from "../../widgets/Common/StatListWithChartWidget";
import DonutChartWidget from "../../widgets/SocialAnalytics/DonutChartWidget";
import CompareWidget from "../../widgets/SocialAnalytics/CompareWidget";
import GeographicDistributionWidget from "../../widgets/Common/GeographicDistributionWidget";
import PerformanceWidget from "../../widgets/SocialAnalytics/PerformanceWidget";
import { useFetchSocialAnalyticsWidgetsData } from "../../api/socialAnalytics";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import { isAfter, isSameDay, startOfMonth, subMonths } from "date-fns";
import WidgetLoader from "../../components/common/WidgetLoader";

const SocialAnalytics = () => {
   const [isDbLoading, toggleDbLoad] = useState(false);
 
 
   const { hierarchy, products, apiDashboards } = useGlobalDataStore(
     useShallow((state) => ({
       hierarchy: state.hierarchy,
       products: state.products,
       apiDashboards: state.apiDashboards,
     }))
   );
 
   const {
     globalFilters,
   } = useGlobalFiltersStore(
     useShallow((state) => ({
       globalFilters: state.globalFilters,
     }))
   );

   const combinedFilters = useMemo(() => {
    let useOldNewTable = "OLD"
    const date = globalFilters[LOOKER_FILTER_KEYS.DATE]
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
    }
    const { [LOOKER_FILTER_KEYS.DATE]: dateGlobal, ...filters } = globalFilters

    return {
      ...filters,
      date: dateGlobal,
      useOldNewTable
    };
  }, [globalFilters]);

   const widgets = useMemo(() => {
    const widgetList = apiDashboards?.socialAnalytics?.main || []
    const widgetMap = getOrderedWidgets(widgetList)
    return widgetMap
  }, [apiDashboards])

  const configs = useMemo(() => {
    if (!widgets?.length) return []
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {})

    return widgetsConfig
  }, [widgets])

  const apiResponse = useFetchSocialAnalyticsWidgetsData(buildPayload({
    filters: combinedFilters,
    // advancedFilterOptions,
    widgets: widgets?.flatMap(row => row),
    // loadAll
  }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return {}
    const allWidgets = widgets?.flatMap(row => row)
    const widgetLoaders = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const isLoading = apiResponse[index]?.isLoading
        return { ...acc, [widgetId]: !!isLoading }
      }, {})
    return widgetLoaders
  }, [apiResponse, widgets])

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return []
    const allWidgets = widgets?.flatMap(row => row)
    const widgetData = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const data = apiResponse[index]?.data
        if (!data) return { ...acc, [widgetId]: [] }
        return { ...acc, [widgetId]: data?.data?.data || [] }
      }, {})
    return widgetData
  }, [apiResponse, widgets])
   
   useEffect(() => {
     Mixpanel.trackEvent("Social Analytics Opened", {});
   }, []);
 
   const isLoading = !products?.length || !hierarchy;
 
   const isLocked = !products?.length ||
     !hierarchy ||
     !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]
   //   !products.find(item => item.productKey === SOCIAL_ANALYTICS_IDENTIFIERS.productKey) ||
   //   !hierarchy?.[SOCIAL_ANALYTICS_IDENTIFIERS.productKey]?.find(item => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]);
 
   if (isLocked && !isLoading) {
     const results = searchHierarchyAcrossProducts(hierarchy, globalFilters)
     const entity = results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || ""
     return (
       <Upgrade
         entity={entity}
         {...SOCIAL_ANALYTICS_IDENTIFIERS.unlockDetails}
       />
     )
   }

   const Load = (flex = "1") => (
    <LoadingContainer style={{ flex }}>
      <WidgetLoader />
    </LoadingContainer>
  )
 
   return (
     <SocialAnalyticsContainer>
       <HeaderContainer>
         <Subheader
           title="Social Analytics"
           entity={
             getSelectedEntityName(
               hierarchy,
               globalFilters,
               SOCIAL_ANALYTICS_IDENTIFIERS
             ).name
           }
           entityType={
             getSelectedEntityName(
               hierarchy,
               globalFilters,
               SOCIAL_ANALYTICS_IDENTIFIERS
             ).type
           }
           filtersDisabled={isDbLoading}
         />
       </HeaderContainer>
       <ContentContainer>

           {!!widgets?.length &&
             widgets.map((row) => (
               <Row key={row[0]?.widgetId}>
                 {row.map((widget) =>
                   loaders[widget.widgetId] ? (
                     Load(widget.widgetPosition.width)
                   ) : (
                     <SkeletonContainer
                       style={{ flex: widget.widgetPosition.width }}
                       key={widget.widgetId}
                     >
                       <widget.Component
                         data={widgetDataMap[widget.widgetId]}
                         config={configs[widget.widgetId]}
                         filters={
                           !!widget?.buildFilterProps
                             ? widget?.buildFilterProps({
                                 filters: combinedFilters,
                                 config: configs[widget.widgetId],
                               })
                             : null
                         }
                         // onFilterChange={handleFilterChange}
                         // onGlobalFilterChange={handleGlobalFilterChange}
                         // onDetailedInisights={() => handleDetailedInisights(widget.widgetId)}
                         // onDownload={() => handleOnDownload(widget.widgetId)}
                       />
                     </SkeletonContainer>
                   )
                 )}
               </Row>
             ))}
         {/* <div style={{ display: "flex", gap: "1rem", width: "100%" }}>
           <div style={{ width: "100%" }}>
             <CompareWidget
               data={compareWidgetData}
               config={compareWidgetConfig}
             />
           </div>
         </div>
         <div style={{ display: "flex", gap: "1rem", width: "100%" }}>
           <div style={{ width: "50%" }}>
             <PerformanceWidget
               data={compareWidgetData}
               config={performanceWidgetConfig}
             />
           </div>
           <div style={{ width: "50%" }}>
             <GeographicDistributionWidget
               data={geographicDistributionData}
               config={geographicDistributionConfig}
             />
           </div>
         </div> */}
       </ContentContainer>
     </SocialAnalyticsContainer>
   );
 };

export default SocialAnalytics;
