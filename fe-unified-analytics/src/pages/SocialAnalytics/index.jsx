import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { useSearchParams } from "react-router-dom";

import { SocialAnalyticsContainer, EmptyContainer, ContentContainer, HeaderContainer } from "./styles";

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
import { parsePayloadFilters } from "./helpers";
import { getSelectedEntityName, searchHierarchyAcrossProducts, searchHierarchyData } from "../../utils/searchHelpers";
import { onTrackMixPanelEvent } from "../../helpers/eventHandler";
import OverviewWidget from "../../widgets/Programmatic/OverviewWidget";
import { overviewData, overviewConfig, costOverviewData, costOverviewConfig, campaignOverviewData, campaignOverviewConfig, compareWidgetData, compareWidgetConfig, geographicDistributionData, geographicDistributionConfig, performanceWidgetConfig } from "./dataConfig";
import StatListWithChartWidget from "../../widgets/Common/StatListWithChartWidget";
import DonutChartWidget from "../../widgets/SocialAnalytics/DonutChartWidget";
import CompareWidget from "../../widgets/SocialAnalytics/CompareWidget";
import GeographicDistributionWidget from "../../widgets/Common/GeographicDistributionWidget";
import PerformanceWidget from "../../widgets/SocialAnalytics/PerformanceWidget";

const SocialAnalytics = ({ localWidgetFilters }) => {
   let [searchParams, setSearchParams] = useSearchParams();
   const [isDbLoading, toggleDbLoad] = useState(false);
 
   const params = Object.fromEntries([...searchParams]);
 
   const { hierarchy, models, products } = useGlobalDataStore(
     useShallow((state) => ({
       hierarchy: state.hierarchy,
       models: state.models,
       products: state.products,
     }))
   );
 
   const {
     globalFilters,
     embedUrl,
   } = useGlobalFiltersStore(
     useShallow((state) => ({
       globalFilters: state.globalFilters,
       embedUrl: state.embedUrl,
     }))
   );
 
   const { data: { data: campaigns } = [], isLoading: isCampaignsLoading } =
     useFetchCampaigns(
       buildCampaignListPayload(params, models),
       parsePayloadFilters(params)
     );
 
   const { data: { data: locations } = [], isLoading: isLocationsLoading } =
     useFetchLocations(
       buildCountryListPayload(params, models),
       parsePayloadFilters(params)
     );
 
   const combinedFilters = useMemo(() => {
     return {
       ...localWidgetFilters,
       ...(!!campaigns?.length && {
         campaigns: JSON.stringify(campaigns),
       }),
       ...(!!locations?.length && {
         locations: JSON.stringify(locations),
       }),
     };
   }, [localWidgetFilters, campaigns, locations]);
 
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
 
   return (
     <SocialAnalyticsContainer>
       <HeaderContainer>
         <Subheader
           title="Social Analytics"
           entity={getSelectedEntityName(hierarchy, globalFilters, SOCIAL_ANALYTICS_IDENTIFIERS).name}
           entityType={getSelectedEntityName(hierarchy, globalFilters, SOCIAL_ANALYTICS_IDENTIFIERS).type}
           filtersDisabled={isDbLoading}
         />
       </HeaderContainer>
       <ContentContainer>
         <div style={{display: "flex",gap:"1rem", width: "100%" }}>
           <div style={{ width: "30%" }}>
            <OverviewWidget 
              data={overviewData}
              config={overviewConfig}
            />
           </div>
           <div style={{ width: "30%" }}>
            <StatListWithChartWidget 
              data={costOverviewData}
              config={costOverviewConfig}
            />
           </div>
           <div style={{ width: "40%" }}>
            <DonutChartWidget 
              data={campaignOverviewData}
              config={campaignOverviewConfig}
            />
           </div>
         </div>
         <div style={{display: "flex",gap:"1rem", width: "100%" }}>
           <div style={{ width: "100%" }}>
            <CompareWidget
              data={compareWidgetData}
              config={compareWidgetConfig}
            />
           </div>
         </div>
         <div style={{display: "flex",gap:"1rem", width: "100%" }}>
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
         </div>
       </ContentContainer>
     </SocialAnalyticsContainer>
   );
 };

export default SocialAnalytics;
